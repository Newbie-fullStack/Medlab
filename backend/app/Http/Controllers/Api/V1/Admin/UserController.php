<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Spatie\Permission\Models\Role;

class UserController extends Controller
{
    public function index(Request $request)
    {
        $query = User::with(['roles', 'patient', 'doctor', 'staff'])
            ->withTrashed($request->boolean('with_deleted'));

        if ($request->filled('search')) {
            $q = $request->search;
            $query->where(fn($q2) => $q2->where('name', 'like', "%$q%")
                ->orWhere('email', 'like', "%$q%")
                ->orWhere('phone', 'like', "%$q%"));
        }

        if ($request->filled('role')) {
            $query->role($request->role);
        }

        if ($request->filled('verified')) {
            $query->where('is_verified', $request->boolean('verified'));
        }

        $users = $query->latest()->paginate($request->integer('per_page', 20));

        return response()->json(['success' => true, 'data' => $users]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name'     => 'required|string|max:255',
            'email'    => 'required|email|unique:users',
            'phone'    => 'required|string|unique:users',
            'password' => 'required|string|min:8',
            'role'     => 'required|string|exists:roles,name',
            'locale'   => 'nullable|in:fr,ar,en',
        ]);

        $user = User::create([
            'name'               => $data['name'],
            'email'              => $data['email'],
            'phone'              => $data['phone'],
            'password'           => Hash::make($data['password']),
            'locale'             => $data['locale'] ?? 'fr',
            'is_verified'        => true,
            'email_verified_at'  => now(),
            'phone_verified_at'  => now(),
        ]);

        $user->assignRole($data['role']);

        return response()->json(['success' => true, 'data' => $user->load('roles')], 201);
    }

    public function show($id)
    {
        $user = User::with(['roles', 'permissions', 'patient', 'doctor', 'staff'])->findOrFail($id);
        return response()->json(['success' => true, 'data' => $user]);
    }

    public function update(Request $request, $id)
    {
        $user = User::findOrFail($id);

        $data = $request->validate([
            'name'   => 'sometimes|string|max:255',
            'email'  => "sometimes|email|unique:users,email,$id",
            'phone'  => "sometimes|string|unique:users,phone,$id",
            'locale' => 'nullable|in:fr,ar,en',
            'is_verified' => 'nullable|boolean',
        ]);

        if ($request->filled('password')) {
            $data['password'] = Hash::make($request->password);
        }

        $user->update($data);

        return response()->json(['success' => true, 'data' => $user->fresh('roles')]);
    }

    public function destroy($id)
    {
        $user = User::findOrFail($id);
        $user->delete();
        return response()->json(['success' => true, 'message' => 'Utilisateur supprimé']);
    }

    public function assignRoles(Request $request, $id)
    {
        $request->validate(['roles' => 'required|array', 'roles.*' => 'exists:roles,name']);
        $user = User::findOrFail($id);
        $user->syncRoles($request->roles);
        return response()->json(['success' => true, 'data' => $user->load('roles')]);
    }
}
