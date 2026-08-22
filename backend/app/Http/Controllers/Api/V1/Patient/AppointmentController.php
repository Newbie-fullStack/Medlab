<?php

namespace App\Http\Controllers\Api\V1\Patient;

use App\Http\Controllers\Controller;
use App\Mail\AppointmentBookedMail;
use App\Mail\AppointmentCancelledMail;
use App\Models\Appointment;
use App\Models\Notification;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class AppointmentController extends Controller
{
    public function index(Request $request)
    {
        $patient = $request->user()->patient;

        $query = Appointment::where('patient_id', $patient->id)
            ->orderByDesc('slot_datetime');

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        $appointments = $query->paginate($request->integer('per_page', 10));
        return response()->json(['success' => true, 'data' => $appointments]);
    }

    public function store(Request $request)
    {
        $patient = $request->user()->patient;

        $data = $request->validate([
            'type'          => 'required|in:lab,home',
            'slot_datetime' => 'required|date|after:now',
            'address'       => 'required_if:type,home|nullable|string',
            'notes'         => 'nullable|string',
        ]);

        // Check if slot is already booked
        $slotDateTime = \Carbon\Carbon::parse($data['slot_datetime']);
        $existingAppointment = Appointment::whereDate('slot_datetime', $slotDateTime->toDateString())
            ->whereTime('slot_datetime', $slotDateTime->format('H:i'))
            ->whereNotIn('status', ['cancelled'])
            ->first();

        if ($existingAppointment) {
            return response()->json([
                'success' => false,
                'message' => 'Ce créneau est déjà réservé. Veuillez choisir une autre date ou heure.',
            ], 422);
        }

        $appointment = Appointment::create(array_merge($data, [
            'patient_id' => $patient->id,
            'status'     => 'pending',
        ]));

        $appointment->load('patient.user');
        try {
            Mail::to($request->user()->email)->send(new AppointmentBookedMail($appointment));
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::warning('Appointment booked mail failed: ' . $e->getMessage());
        }

        // Notify all receptionists
        $receptionists = User::role('receptionist')->get();
        foreach ($receptionists as $receptionist) {
            Notification::create([
                'user_id' => $receptionist->id,
                'type' => 'new_appointment',
                'title' => 'Nouveau rendez-vous',
                'message' => $request->user()->name . ' a pris un rendez-vous pour le ' . $slotDateTime->format('d/m/Y à H:i'),
                'data' => [
                    'appointment_id' => $appointment->id,
                    'patient_name' => $request->user()->name,
                    'date' => $data['slot_datetime'],
                    'type' => $data['type'],
                ],
            ]);
        }

        return response()->json(['success' => true, 'data' => $appointment], 201);
    }

    public function show(Request $request, $id)
    {
        $patient     = $request->user()->patient;
        $appointment = Appointment::where('patient_id', $patient->id)->findOrFail($id);
        return response()->json(['success' => true, 'data' => $appointment]);
    }

    public function update(Request $request, $id)
    {
        $patient     = $request->user()->patient;
        $appointment = Appointment::where('patient_id', $patient->id)
            ->whereIn('status', ['pending', 'confirmed'])
            ->findOrFail($id);

        $data = $request->validate([
            'slot_datetime' => 'sometimes|date|after:now',
            'notes'         => 'nullable|string',
        ]);

        // Check if new slot is already booked (exclude current appointment)
        if (isset($data['slot_datetime'])) {
            $slotDateTime = \Carbon\Carbon::parse($data['slot_datetime']);
            $existingAppointment = Appointment::whereDate('slot_datetime', $slotDateTime->toDateString())
                ->whereTime('slot_datetime', $slotDateTime->format('H:i'))
                ->whereNotIn('status', ['cancelled'])
                ->where('id', '!=', $id)
                ->first();

            if ($existingAppointment) {
                return response()->json([
                    'success' => false,
                    'message' => 'Ce créneau est déjà réservé. Veuillez choisir une autre date ou heure.',
                ], 422);
            }
        }

        $appointment->update($data);
        return response()->json(['success' => true, 'data' => $appointment]);
    }

    public function cancel(Request $request, $id)
    {
        $patient     = $request->user()->patient;
        $appointment = Appointment::where('patient_id', $patient->id)
            ->whereNotIn('status', ['cancelled', 'collected'])
            ->findOrFail($id);

        $appointment->update([
            'status'              => 'cancelled',
            'cancelled_at'        => now(),
            'cancellation_reason' => $request->reason,
        ]);

        $appointment->load('patient.user');
        try {
            Mail::to($request->user()->email)->send(new AppointmentCancelledMail($appointment, $request->reason));
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::warning('Appointment cancelled mail failed: ' . $e->getMessage());
        }

        return response()->json(['success' => true, 'message' => 'Rendez-vous annulé']);
    }

    public function availableSlots(Request $request)
    {
        $request->validate(['date' => 'required|date']);
        $date  = $request->date;
        $slots = [];
        $start = 8;
        $end   = 17;

        $booked = Appointment::whereDate('slot_datetime', $date)
            ->whereNotIn('status', ['cancelled'])
            ->pluck('slot_datetime')
            ->map(fn($d) => $d->format('H:i'))
            ->toArray();

        for ($h = $start; $h < $end; $h++) {
            foreach (['00', '30'] as $m) {
                $time = sprintf('%02d:%s', $h, $m);
                $slots[] = ['time' => $time, 'available' => !in_array($time, $booked)];
            }
        }

        return response()->json(['success' => true, 'data' => $slots]);
    }
}
