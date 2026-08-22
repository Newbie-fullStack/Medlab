<?php

namespace App\Http\Controllers\Api\V1\Doctor;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Patient;
use App\Models\Result;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $doctor = $request->user()->doctor;

        $patientIds = Order::where('doctor_id', $doctor->id)
            ->distinct()->pluck('patient_id');

        $data = [
            'total_patients'    => $patientIds->count(),
            'orders_this_month' => Order::where('doctor_id', $doctor->id)
                ->whereMonth('created_at', now()->month)->count(),
            'pending_results'   => Result::whereHas('orderItem.order', fn($q) =>
                    $q->where('doctor_id', $doctor->id))
                ->where('status', 'pending')->count(),
            'recent_orders'     => Order::where('doctor_id', $doctor->id)
                ->with(['patient.user'])
                ->latest()->limit(5)->get(),
        ];

        return response()->json(['success' => true, 'data' => $data]);
    }
}
