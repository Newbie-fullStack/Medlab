<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class QuickTestUserSeeder extends Seeder
{
    public function run(): void
    {
        // Super Admin
        $admin = User::firstOrCreate(
            ['email' => 'admin@medlab.ma'],
            [
                'name' => 'Super Admin',
                'password' => Hash::make('password'),
                'is_verified' => true,
                'email_verified_at' => now(),
                'phone_verified_at' => now(),
                'locale' => 'fr',
            ]
        );
        
        if (!$admin->hasRole('super_admin')) {
            $admin->assignRole('super_admin');
        }

        echo "✅ Super Admin: admin@medlab.ma / password\n";
    }
}
