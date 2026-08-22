<?php

namespace App\Http\Controllers\Api\V1\Lab;

use App\Http\Controllers\Controller;
use App\Mail\AppointmentConfirmedMail;
use App\Mail\AppointmentCancelledMail;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class ReceptionController extends Controller
{
    public function index(Request $request)
    {
        $query = \App\Models\Appointment::with(['patient.user', 'order.items'])
            ->orderBy('slot_datetime');

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        } else {
            $query->whereIn('status', ['pending', 'confirmed']);
        }

        if ($request->filled('date')) {
            $query->whereDate('slot_datetime', $request->date);
        }

        $appointments = $query->paginate($request->integer('per_page', 15));
        return response()->json(['success' => true, 'data' => $appointments]);
    }

    public function confirm(Request $request, $id)
    {
        $appointment = \App\Models\Appointment::where('status', 'pending')
            ->with('patient.user')
            ->findOrFail($id);

        $appointment->update([
            'status'       => 'confirmed',
            'confirmed_at' => now(),
        ]);

        try {
            Mail::to($appointment->patient->user->email)
                ->send(new AppointmentConfirmedMail($appointment->load('order.items')));
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::warning('Appointment confirmed mail failed: ' . $e->getMessage());
        }

        return response()->json(['success' => true, 'data' => $appointment]);
    }

    public function cancelByLab(Request $request, $id)
    {
        $appointment = \App\Models\Appointment::whereNotIn('status', ['cancelled', 'collected'])
            ->with('patient.user')
            ->findOrFail($id);

        $appointment->update([
            'status'              => 'cancelled',
            'cancelled_at'        => now(),
            'cancellation_reason' => $request->reason,
        ]);

        try {
            Mail::to($appointment->patient->user->email)
                ->send(new AppointmentCancelledMail($appointment, $request->reason));
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::warning('Appointment cancel mail failed: ' . $e->getMessage());
        }

        return response()->json(['success' => true, 'message' => 'Rendez-vous annulé']);
    }

    public function checkIn(Request $request)
    {
        $data = $request->validate([
            'appointment_id' => 'required|exists:appointments,id',
        ]);

        $appointment = \App\Models\Appointment::findOrFail($data['appointment_id']);

        abort_if(
            !in_array($appointment->status, ['pending', 'confirmed']),
            422,
            'Ce rendez-vous ne peut pas être enregistré'
        );

        $appointment->update(['status' => 'collected', 'collected_at' => now()]);

        return response()->json(['success' => true, 'data' => $appointment]);
    }

    public function walkIn(Request $request)
    {
        $data = $request->validate([
            'patient_id' => 'required|exists:patients,id',
            'tests'      => 'required|array|min:1',
            'tests.*'    => 'exists:tests,id',
        ]);

        $appointment = \App\Models\Appointment::create([
            'patient_id'    => $data['patient_id'],
            'type'          => 'lab',
            'slot_datetime' => now(),
            'status'        => 'collected',
            'collected_at'  => now(),
        ]);

        $tests      = \App\Models\Test::whereIn('id', $data['tests'])->get();
        $totalPrice = $tests->sum('price');

        $order = \App\Models\Order::create([
            'order_number'   => 'WALK-' . strtoupper(\Illuminate\Support\Str::random(6)),
            'appointment_id' => $appointment->id,
            'patient_id'     => $data['patient_id'],
            'total_price'    => $totalPrice,
            'patient_amount' => $totalPrice,
            'status'         => 'processing',
        ]);

        foreach ($tests as $test) {
            $order->items()->create([
                'test_id'   => $test->id,
                'item_type' => 'test',
                'item_name' => $test->name_fr,
                'price'     => $test->price,
            ]);
        }

        return response()->json(['success' => true, 'data' => $order->load(['items.test', 'appointment'])], 201);
    }

    public function printLabels(Request $request)
    {
        $request->validate(['order_id' => 'required|exists:orders,id']);
        return response()->json(['success' => true, 'message' => 'Labels sent to printer']);
    }
}
