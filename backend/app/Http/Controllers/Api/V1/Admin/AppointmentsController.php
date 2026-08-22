<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Models\Appointment;
use Illuminate\Http\Request;

class AppointmentsController extends Controller
{
    public function index(Request $request)
    {
        $query = Appointment::with(['patient.user', 'nurse']);
        
        if ($request->search) {
            $query->whereHas('patient.user', fn($q) => 
                $q->where('name', 'like', "%{$request->search}%")
                  ->orWhere('phone', 'like', "%{$request->search}%")
            );
        }
        
        if ($request->status) {
            $query->where('status', $request->status);
        }
        
        if ($request->type) {
            $query->where('type', $request->type);
        }
        
        $appointments = $query->orderByDesc('slot_datetime')->paginate($request->per_page ?? 20);
        
        return response()->json(['success' => true, 'data' => $appointments]);
    }
    
    public function confirm($id)
    {
        $appointment = Appointment::findOrFail($id);
        $appointment->update(['status' => 'confirmed']);
        return response()->json(['success' => true, 'message' => 'Rendez-vous confirmé']);
    }
    
    public function cancel($id)
    {
        $appointment = Appointment::findOrFail($id);
        $appointment->update(['status' => 'cancelled']);
        return response()->json(['success' => true, 'message' => 'Rendez-vous annulé']);
    }
}
