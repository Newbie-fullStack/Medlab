<?php

namespace App\Http\Controllers\Api\V1\Quality;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class EquipmentController extends Controller
{
    public function index(\Illuminate\Http\Request $r)
    {
        $equipment = \App\Models\Equipment::orderBy('name')->paginate($r->integer('per_page', 20));
        return response()->json(['success' => true, 'data' => $equipment]);
    }

    public function store(\Illuminate\Http\Request $r)
    {
        $data = $r->validate(['name' => 'required|string', 'serial_number' => 'nullable|string', 'last_calibration' => 'nullable|date', 'next_calibration' => 'nullable|date']);
        return response()->json(['success' => true, 'data' => \App\Models\Equipment::create($data)], 201);
    }

    public function show($id)
    {
        return response()->json(['success' => true, 'data' => \App\Models\Equipment::findOrFail($id)]);
    }

    public function update(\Illuminate\Http\Request $r, $id)
    {
        $eq = \App\Models\Equipment::findOrFail($id);
        $eq->update($r->only(['name', 'serial_number', 'last_calibration', 'next_calibration', 'status']));
        return response()->json(['success' => true, 'data' => $eq]);
    }

    public function destroy($id)
    {
        \App\Models\Equipment::findOrFail($id)->delete();
        return response()->json(['success' => true, 'message' => 'Équipement supprimé']);
    }
}
