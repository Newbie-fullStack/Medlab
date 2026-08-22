<?php

namespace App\Http\Controllers\Api\V1\Lab;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class ValidationController extends Controller
{
    public function queue(Request $request)
    {
        $results = \App\Models\Result::where('status', 'tech_validated')
            ->with(['test', 'orderItem.order.patient.user', 'technician'])
            ->orderByDesc('is_critical')
            ->orderBy('tech_validated_at')
            ->paginate($request->integer('per_page', 20));

        return response()->json(['success' => true, 'data' => $results]);
    }

    public function validate(Request $request, $id)
    {
        $result = \App\Models\Result::where('status', 'tech_validated')->findOrFail($id);

        $result->update([
            'bio_id'           => $request->user()->id,
            'bio_validated_at' => now(),
            'status'           => 'bio_validated',
            'comment'          => $request->comment ?? $result->comment,
        ]);

        $allValidated = \App\Models\Result::where('sample_id', $result->sample_id)
            ->where('status', '!=', 'bio_validated')->doesntExist();

        if ($allValidated) {
            $result->orderItem->order->update(['status' => 'completed']);
        }

        return response()->json(['success' => true, 'data' => $result->load('test')]);
    }

    public function addComment(Request $request, $id)
    {
        $data   = $request->validate(['comment' => 'required|string']);
        $result = \App\Models\Result::findOrFail($id);
        $result->update(['comment' => $data['comment']]);
        return response()->json(['success' => true, 'data' => $result]);
    }

    public function sign(Request $request, $id)
    {
        $result = \App\Models\Result::where('status', 'bio_validated')->findOrFail($id);
        return response()->json(['success' => true, 'data' => $result, 'message' => 'Result signed']);
    }
}
