<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;

class RoleSeeder extends Seeder
{
    public function run(): void
    {
        // Create roles
        $roles = [
            'super_admin',
            'admin',
            'biologist',
            'technician',
            'receptionist',
            'nurse',
            'doctor',
            'patient',
        ];

        foreach ($roles as $roleName) {
            Role::firstOrCreate(['name' => $roleName]);
        }

        // Create permissions
        $permissions = [
            // Patient permissions
            'view_own_results',
            'book_appointment',
            'view_own_invoices',
            'manage_own_profile',
            
            // Doctor permissions
            'view_patient_results',
            'create_prescription',
            
            // Lab staff permissions
            'manage_samples',
            'enter_results',
            'validate_results',
            'manage_appointments',
            
            // Admin permissions
            'manage_users',
            'manage_tests',
            'view_analytics',
            'manage_settings',
            'manage_quality',
        ];

        foreach ($permissions as $permissionName) {
            Permission::firstOrCreate(['name' => $permissionName]);
        }

        // Assign permissions to roles
        $patient = Role::findByName('patient');
        $patient->givePermissionTo([
            'view_own_results',
            'book_appointment',
            'view_own_invoices',
            'manage_own_profile',
        ]);

        $doctor = Role::findByName('doctor');
        $doctor->givePermissionTo([
            'view_patient_results',
            'create_prescription',
        ]);

        $technician = Role::findByName('technician');
        $technician->givePermissionTo([
            'manage_samples',
            'enter_results',
        ]);

        $biologist = Role::findByName('biologist');
        $biologist->givePermissionTo([
            'manage_samples',
            'enter_results',
            'validate_results',
        ]);

        $receptionist = Role::findByName('receptionist');
        $receptionist->givePermissionTo([
            'manage_appointments',
            'manage_samples',
        ]);

        $admin = Role::findByName('admin');
        $admin->givePermissionTo(Permission::all());

        $superAdmin = Role::findByName('super_admin');
        $superAdmin->givePermissionTo(Permission::all());
    }
}
