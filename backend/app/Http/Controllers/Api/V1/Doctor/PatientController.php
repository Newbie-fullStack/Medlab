<?php

namespace App\Http\Controllers\Api\V1\Doctor;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class PatientController extends Controller
{
    public function index(Request $request)
    {
        $doctor     = $request->user()->doctor;
        $patientIds = \App\Models\Order::where('doctor_id', $doctor->id)->distinct()->pluck('patient_id');

        $patients = \App\Models\Patient::whereIn('id', $patientIds)
            ->with('user')
            ->paginate($request->integer('per_page', 20));

        return response()->json(['success' => true, 'data' => $patients]);
    }

    public function show(Request $request, $id)
    {
        $doctor     = $request->user()->doctor;
        $patientIds = \App\Models\Order::where('doctor_id', $doctor->id)->distinct()->pluck('patient_id');

        $patient = \App\Models\Patient::whereIn('id', $patientIds)
            ->with(['user', 'appointments', 'orders.items.test'])
            ->findOrFail($id);

        return response()->json(['success' => true, 'data' => $patient]);
    }
}
