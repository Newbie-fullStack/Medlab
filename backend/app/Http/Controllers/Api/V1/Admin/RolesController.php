<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;

class RolesController extends Controller
{
    public function index(Request $request)
    {
        try {
            $roles = Role::with(['permissions'])
                ->get()
                ->map(function ($role) {
                    $role->users_count = \DB::table('model_has_roles')
                        ->where('role_id', $role->id)
                        ->count();
                    return $role;
                });
            
            return response()->json(['success' => true, 'data' => $roles]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de la récupération des rôles: ' . $e->getMessage()
            ], 500);
        }
    }
    
    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|unique:roles',
            'display_name' => 'required|string',
            'description' => 'nullable|string',
            'permissions' => 'array',
        ]);
        
        $role = Role::create([
            'name' => $data['name'],
            'guard_name' => 'api',
        ]);
        
        if (!empty($data['permissions'])) {
            $role->syncPermissions($data['permissions']);
        }
        
        return response()->json(['success' => true, 'data' => $role], 201);
    }
    
    public function update(Request $request, $id)
    {
        $role = Role::findOrFail($id);
        
        $data = $request->validate([
            'display_name' => 'sometimes|string',
            'description' => 'nullable|string',
            'permissions' => 'array',
        ]);
        
        if (!empty($data['permissions'])) {
            $role->syncPermissions($data['permissions']);
        }
        
        return response()->json(['success' => true, 'data' => $role]);
    }
    
    public function destroy($id)
    {
        $role = Role::findOrFail($id);
        $role->delete();
        return response()->json(['success' => true, 'message' => 'Rôle supprimé']);
    }
    
    public function permissions()
    {
        $permissions = Permission::all()->groupBy(fn($p) => explode('_', $p->name)[0]);
        return response()->json(['success' => true, 'data' => $permissions]);
    }
}
