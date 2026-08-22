<?php

namespace App\Http\Controllers\Api\V1\Lab;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class SampleController extends Controller
{
    public function index(Request $request)
    {
        $query = \App\Models\Sample::with(['order.patient.user', 'order.items.test']);

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        if ($request->filled('date')) {
            $query->whereDate('created_at', $request->date);
        }

        $samples = $query->orderByDesc('created_at')->paginate($request->integer('per_page', 20));
        return response()->json(['success' => true, 'data' => $samples]);
    }

    public function receive(Request $request)
    {
        $data = $request->validate([
            'order_id'      => 'required|exists:orders,id',
            'container_type'=> 'nullable|string',
            'volume'        => 'nullable|string',
            'condition'     => 'nullable|in:acceptable,hemolyzed,lipemic,insufficient',
        ]);

        $order  = \App\Models\Order::with('items')->findOrFail($data['order_id']);
        $sample = \App\Models\Sample::create(array_merge($data, [
            'patient_id'  => $order->patient_id,
            'received_at' => now(),
            'status'      => 'received',
            'barcode'     => 'SMP-' . strtoupper(\Illuminate\Support\Str::random(8)),
        ]));

        $order->update(['status' => 'processing']);

        foreach ($order->items as $item) {
            \App\Models\Result::create([
                'order_item_id' => $item->id,
                'sample_id'     => $sample->id,
                'test_id'       => $item->test_id,
                'status'        => 'pending',
            ]);
        }

        return response()->json(['success' => true, 'data' => $sample->load('order')], 201);
    }

    public function updateStatus(Request $request, $id)
    {
        $data   = $request->validate(['status' => 'required|string']);
        $sample = \App\Models\Sample::findOrFail($id);
        $sample->update($data);
        return response()->json(['success' => true, 'data' => $sample]);
    }

    public function reject(Request $request, $id)
    {
        $data   = $request->validate(['reason' => 'required|string']);
        $sample = \App\Models\Sample::findOrFail($id);
        $sample->update(['status' => 'rejected', 'rejection_reason' => $data['reason']]);
        return response()->json(['success' => true, 'data' => $sample]);
    }
}
