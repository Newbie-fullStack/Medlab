<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Models\AuditLog;
use Illuminate\Http\Request;

class AuditLogsController extends Controller
{
    public function index(Request $request)
    {
        $query = AuditLog::with(['user']);
        
        if ($request->search) {
            $query->whereHas('user', fn($q) => 
                $q->where('name', 'like', "%{$request->search}%")
            );
        }
        
        if ($request->action) {
            $query->where('action', $request->action);
        }
        
        $logs = $query->orderByDesc('created_at')->paginate($request->per_page ?? 50);
        
        return response()->json(['success' => true, 'data' => $logs]);
    }
}
