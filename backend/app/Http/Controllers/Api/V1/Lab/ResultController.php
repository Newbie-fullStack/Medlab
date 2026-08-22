<?php

namespace App\Http\Controllers\Api\V1\Lab;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class ResultController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'order_item_id' => 'required|exists:order_items,id',
            'sample_id'     => 'required|exists:samples,id',
            'value'         => 'required|string',
            'unit'          => 'nullable|string',
            'comment'       => 'nullable|string',
        ]);

        $result = \App\Models\Result::where('order_item_id', $data['order_item_id'])
            ->where('sample_id', $data['sample_id'])
            ->firstOrFail();

        $result->update(array_merge($data, [
            'tech_id'           => $request->user()->id,
            'tech_validated_at' => now(),
            'status'            => 'tech_validated',
        ]));

        $abnormal = $result->checkIfAbnormal();
        $critical  = $result->checkIfCritical();
        $result->update(['is_abnormal' => $abnormal, 'is_critical' => $critical]);

        return response()->json(['success' => true, 'data' => $result->load('test')]);
    }

    public function importAnalyzer(Request $request)
    {
        return response()->json(['success' => false, 'message' => 'Analyzer import not yet implemented'], 501);
    }
}
