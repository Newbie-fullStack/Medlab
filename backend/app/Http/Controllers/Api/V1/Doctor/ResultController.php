<?php

namespace App\Http\Controllers\Api\V1\Doctor;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class ResultController extends Controller
{
    public function patientResults(Request $request, $patientId)
    {
        $doctor     = $request->user()->doctor;
        $patientIds = \App\Models\Order::where('doctor_id', $doctor->id)->distinct()->pluck('patient_id');

        abort_if(!$patientIds->contains($patientId), 403, 'Accès non autorisé');

        $orderIds = \App\Models\Order::where('patient_id', $patientId)->pluck('id');

        $results = \App\Models\Result::whereHas('orderItem', fn($q) => $q->whereIn('order_id', $orderIds))
            ->with(['test.referenceRanges', 'orderItem.order'])
            ->where('status', 'bio_validated')
            ->orderByDesc('created_at')
            ->paginate($request->integer('per_page', 10));

        return response()->json(['success' => true, 'data' => $results]);
    }
}
