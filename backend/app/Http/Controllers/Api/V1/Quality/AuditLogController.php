<?php

namespace App\Http\Controllers\Api\V1\Quality;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class AuditLogController extends Controller
{
    public function index(\Illuminate\Http\Request $request)
    {
        $logs = \App\Models\AuditLog::with('user')
            ->when($request->filled('user_id'), fn($q) => $q->where('user_id', $request->user_id))
            ->when($request->filled('action'),  fn($q) => $q->where('action',  $request->action))
            ->orderByDesc('created_at')
            ->paginate($request->integer('per_page', 30));

        return response()->json(['success' => true, 'data' => $logs]);
    }
}
