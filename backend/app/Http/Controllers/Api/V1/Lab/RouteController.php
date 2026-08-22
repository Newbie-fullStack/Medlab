<?php

namespace App\Http\Controllers\Api\V1\Lab;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class RouteController extends Controller
{
    public function index(Request $request)
    {
        $nurse = $request->user()->id;

        $appointments = \App\Models\Appointment::where('nurse_id', $nurse)
            ->where('type', 'home')
            ->with(['patient.user'])
            ->orderBy('slot_datetime', 'desc')
            ->paginate($request->per_page ?? 10);

        return response()->json(['success' => true, 'data' => $appointments]);
    }

    public function todayRoutes(Request $request)
    {
        $nurse = $request->user()->id;

        $appointments = \App\Models\Appointment::where('nurse_id', $nurse)
            ->where('type', 'home')
            ->whereDate('slot_datetime', today())
            ->whereIn('status', ['confirmed', 'pending'])
            ->with(['patient.user'])
            ->orderBy('slot_datetime')
            ->get();

        return response()->json(['success' => true, 'data' => $appointments]);
    }

    public function completeCollection(Request $request, $id)
    {
        $appointment = \App\Models\Appointment::where('nurse_id', $request->user()->id)
            ->where('type', 'home')
            ->findOrFail($id);

        $appointment->update(['status' => 'collected', 'collected_at' => now()]);

        return response()->json(['success' => true, 'data' => $appointment]);
    }

    public function gpsCheckIn(Request $request, $id)
    {
        $data = $request->validate([
            'latitude'  => 'required|numeric',
            'longitude' => 'required|numeric',
        ]);

        $appointment = \App\Models\Appointment::where('nurse_id', $request->user()->id)
            ->findOrFail($id);

        $appointment->update($data);

        return response()->json(['success' => true, 'data' => $appointment]);
    }
}
