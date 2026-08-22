<?php

namespace App\Http\Controllers\Api\V1\Doctor;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class PrescriptionController extends Controller
{
    public function index(Request $request)
    {
        $doctor = $request->user()->doctor;
        $orders = \App\Models\Order::where('doctor_id', $doctor->id)
            ->with(['patient.user', 'items.test'])
            ->orderByDesc('created_at')
            ->paginate($request->integer('per_page', 10));

        return response()->json(['success' => true, 'data' => $orders]);
    }

    public function store(Request $request)
    {
        $doctor = $request->user()->doctor;
        $data   = $request->validate([
            'patient_id' => 'required|exists:patients,id',
            'tests'      => 'required|array|min:1',
            'tests.*'    => 'exists:tests,id',
            'is_urgent'  => 'boolean',
            'notes'      => 'nullable|string',
        ]);

        $appointment = \App\Models\Appointment::create([
            'patient_id'    => $data['patient_id'],
            'type'          => 'lab',
            'slot_datetime' => now()->addDay(),
            'status'        => 'confirmed',
            'notes'         => $data['notes'] ?? null,
        ]);

        $tests      = \App\Models\Test::whereIn('id', $data['tests'])->get();
        $totalPrice = $tests->sum('price');

        $order = \App\Models\Order::create([
            'order_number'    => 'ORD-' . strtoupper(\Illuminate\Support\Str::random(8)),
            'appointment_id'  => $appointment->id,
            'patient_id'      => $data['patient_id'],
            'doctor_id'       => $doctor->id,
            'total_price'     => $totalPrice,
            'patient_amount'  => $totalPrice,
            'status'          => 'confirmed',
            'is_urgent'       => $data['is_urgent'] ?? false,
        ]);

        foreach ($tests as $test) {
            $order->items()->create([
                'test_id'   => $test->id,
                'item_type' => 'test',
                'item_name' => $test->name_fr,
                'price'     => $test->price,
                'is_urgent' => $data['is_urgent'] ?? false,
            ]);
        }

        return response()->json(['success' => true, 'data' => $order->load('items.test')], 201);
    }

    public function show(Request $request, $id)
    {
        $doctor = $request->user()->doctor;
        $order  = \App\Models\Order::where('doctor_id', $doctor->id)
            ->with(['patient.user', 'items.test', 'appointment'])
            ->findOrFail($id);

        return response()->json(['success' => true, 'data' => $order]);
    }
}
