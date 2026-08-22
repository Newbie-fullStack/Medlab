<?php

namespace App\Http\Controllers\Api\V1\Quality;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class QCController extends Controller
{
    public function store(\Illuminate\Http\Request $r)
    {
        $data = $r->validate([
            'test_id'      => 'required|exists:tests,id',
            'control_name' => 'required|string',
            'value'        => 'required|numeric',
            'unit'         => 'nullable|string',
            'mean'         => 'required|numeric',
            'sd'           => 'required|numeric',
        ]);

        $z      = $data['sd'] != 0 ? ($data['value'] - $data['mean']) / $data['sd'] : 0;
        $status = abs($z) <= 2 ? 'pass' : (abs($z) <= 3 ? 'warning' : 'fail');

        $entry = \App\Models\QCEntry::create(array_merge($data, [
            'z_score'      => round($z, 2),
            'status'       => $status,
            'recorded_by'  => $r->user()->id,
        ]));

        return response()->json(['success' => true, 'data' => $entry], 201);
    }

    public function charts(\Illuminate\Http\Request $r)
    {
        $r->validate(['test_id' => 'required|exists:tests,id']);

        $entries = \App\Models\QCEntry::where('test_id', $r->test_id)
            ->orderBy('created_at')
            ->limit(30)
            ->get(['value', 'z_score', 'status', 'mean', 'sd', 'created_at']);

        return response()->json(['success' => true, 'data' => $entries]);
    }
}
