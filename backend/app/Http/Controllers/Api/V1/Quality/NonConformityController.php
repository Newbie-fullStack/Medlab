<?php

namespace App\Http\Controllers\Api\V1\Quality;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class NonConformityController extends Controller
{
    public function index(\Illuminate\Http\Request $r)
    {
        $ncrs = \App\Models\NonConformity::with('reportedBy')
            ->orderByDesc('created_at')->paginate($r->integer('per_page', 20));
        return response()->json(['success' => true, 'data' => $ncrs]);
    }

    public function store(\Illuminate\Http\Request $r)
    {
        $data = $r->validate(['title' => 'required|string', 'description' => 'required|string', 'severity' => 'required|in:low,medium,high,critical']);
        $ncr  = \App\Models\NonConformity::create(array_merge($data, ['reported_by' => $r->user()->id, 'status' => 'open']));
        return response()->json(['success' => true, 'data' => $ncr], 201);
    }

    public function show($id)
    {
        return response()->json(['success' => true, 'data' => \App\Models\NonConformity::with('reportedBy')->findOrFail($id)]);
    }

    public function update(\Illuminate\Http\Request $r, $id)
    {
        $ncr = \App\Models\NonConformity::findOrFail($id);
        $ncr->update($r->only(['title', 'description', 'status', 'corrective_action', 'closed_at']));
        return response()->json(['success' => true, 'data' => $ncr]);
    }

    public function destroy($id)
    {
        \App\Models\NonConformity::findOrFail($id)->delete();
        return response()->json(['success' => true, 'message' => 'NCR supprimée']);
    }
}
