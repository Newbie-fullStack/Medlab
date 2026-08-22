<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Patient;
use App\Models\Doctor;
use App\Models\Staff;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        // Super Admin
        $superAdmin = User::firstOrCreate(
            ['email' => 'admin@medlab.ma'],
            [
                'name' => 'Super Admin',
                'phone' => '+212600000001',
                'password' => Hash::make('password'),
                'is_verified' => true,
                'email_verified_at' => now(),
                'phone_verified_at' => now(),
                'locale' => 'fr',
            ]
        );
        if (!$superAdmin->hasRole('super_admin')) {
            $superAdmin->assignRole('super_admin');
        }

        // Admin
        $admin = User::firstOrCreate(
            ['email' => 'ahmed.alami@medlab.ma'],
            [
                'name' => 'Ahmed Alami',
                'phone' => '+212600000002',
                'password' => Hash::make('password'),
                'is_verified' => true,
                'email_verified_at' => now(),
                'phone_verified_at' => now(),
                'locale' => 'fr',
            ]
        );
        if (!$admin->hasRole('admin')) {
            $admin->assignRole('admin');
        }

        // Biologist
        $biologist = User::firstOrCreate(
            ['email' => 'fatima.bennani@medlab.ma'],
            [
            'name' => 'Dr. Fatima Bennani',
            'email' => 'fatima.bennani@medlab.ma',
            'phone' => '+212600000003',
            'password' => Hash::make('password'),
            'cin' => 'AB123456',
            'gender' => 'female',
            'is_verified' => true,
            'email_verified_at' => now(),
            'phone_verified_at' => now(),
            'locale' => 'fr',
        ]);
        $biologist->assignRole('biologist');
        Staff::firstOrCreate(
            ['employee_id' => 'BIO001'],
            [
                'user_id' => $biologist->id,
                'department' => 'laboratory',
                'shift' => 'morning',
                'hire_date' => now()->subYears(5),
            ]
        );

        // Technician
        $technician = User::firstOrCreate(
            ['email' => 'youssef.idrissi@medlab.ma'],
            [
                'name' => 'Youssef Idrissi',
                'phone' => '+212600000004',
                'password' => Hash::make('password'),
                'cin' => 'CD789012',
                'gender' => 'male',
                'is_verified' => true,
                'email_verified_at' => now(),
                'phone_verified_at' => now(),
                'locale' => 'fr',
            ]
        );
        $technician->assignRole('technician');
        Staff::firstOrCreate(
            ['employee_id' => 'TECH001'],
            [
                'user_id' => $technician->id,
                'department' => 'laboratory',
                'shift' => 'morning',
                'hire_date' => now()->subYears(3),
            ]
        );

        // Receptionist
        $receptionist = User::firstOrCreate(
            ['email' => 'sanaa.moussaoui@medlab.ma'],
            [
                'name' => 'Sanaa Moussaoui',
                'phone' => '+212600000005',
                'password' => Hash::make('password'),
                'cin' => 'EF345678',
                'gender' => 'female',
                'is_verified' => true,
                'email_verified_at' => now(),
                'phone_verified_at' => now(),
                'locale' => 'fr',
            ]
        );
        $receptionist->assignRole('receptionist');
        Staff::firstOrCreate(
            ['employee_id' => 'REC001'],
            [
                'user_id' => $receptionist->id,
                'department' => 'reception',
                'shift' => 'morning',
                'hire_date' => now()->subYears(2),
            ]
        );

        // Nurse
        $nurse = User::firstOrCreate(
            ['email' => 'karim.benjelloun@medlab.ma'],
            [
                'name' => 'Karim Benjelloun',
                'phone' => '+212600000006',
                'password' => Hash::make('password'),
                'cin' => 'GH901234',
                'gender' => 'male',
                'is_verified' => true,
                'email_verified_at' => now(),
                'phone_verified_at' => now(),
                'locale' => 'fr',
            ]
        );
        $nurse->assignRole('nurse');
        Staff::firstOrCreate(
            ['employee_id' => 'NUR001'],
            [
                'user_id' => $nurse->id,
                'department' => 'nursing',
                'shift' => 'morning',
                'hire_date' => now()->subYears(4),
            ]
        );

        // Doctor
        $doctor = User::firstOrCreate(
            ['email' => 'mohammed.tazi@gmail.com'],
            [
                'name' => 'Dr. Mohammed Tazi',
                'phone' => '+212600000007',
                'password' => Hash::make('password'),
                'cin' => 'IJ567890',
                'gender' => 'male',
                'is_verified' => true,
                'email_verified_at' => now(),
                'phone_verified_at' => now(),
                'locale' => 'fr',
            ]
        );
        $doctor->assignRole('doctor');
        Doctor::firstOrCreate(
            ['inpe_number' => 'INPE123456'],
            [
                'user_id' => $doctor->id,
                'specialty' => 'Médecine Générale',
                'clinic_name' => 'Cabinet Dr. Tazi',
                'clinic_address' => '45 Bd Zerktouni, Casablanca',
                'clinic_phone' => '+212522123456',
                'is_verified' => true,
                'verified_at' => now(),
            ]
        );

        // Patients
        $patient1 = User::firstOrCreate(
            ['email' => 'mohammed.alami@gmail.com'],
            [
                'name' => 'Mohammed Alami',
                'phone' => '+212661234567',
                'password' => Hash::make('password'),
                'cin' => 'KL123456',
                'dob' => '1985-03-15',
                'gender' => 'male',
                'address' => '123 Rue Mohammed V',
                'city' => 'Casablanca',
                'postal_code' => '20000',
                'is_verified' => true,
                'email_verified_at' => now(),
                'phone_verified_at' => now(),
                'locale' => 'fr',
            ]
        );
        $patient1->assignRole('patient');
        Patient::firstOrCreate(
            ['user_id' => $patient1->id],
            [
                'insurance_type' => 'cnops',
                'insurance_number' => 'CNOPS123456',
                'insurance_coverage_percentage' => 80.00,
                'medical_history' => 'Diabète type 2',
                'allergies' => 'Pénicilline',
                'sms_notifications' => true,
                'whatsapp_notifications' => true,
                'email_notifications' => true,
            ]
        );

        $patient2 = User::firstOrCreate(
            ['email' => 'amina.benkirane@gmail.com'],
            [
                'name' => 'Amina Benkirane',
                'phone' => '+212662345678',
                'password' => Hash::make('password'),
                'cin' => 'MN789012',
                'dob' => '1992-07-22',
                'gender' => 'female',
                'address' => '456 Avenue Hassan II',
                'city' => 'Rabat',
                'postal_code' => '10000',
                'is_verified' => true,
                'email_verified_at' => now(),
                'phone_verified_at' => now(),
                'locale' => 'ar',
            ]
        );
        $patient2->assignRole('patient');
        Patient::firstOrCreate(
            ['user_id' => $patient2->id],
            [
                'insurance_type' => 'cnss',
                'insurance_number' => 'CNSS789012',
                'insurance_coverage_percentage' => 70.00,
                'sms_notifications' => true,
                'whatsapp_notifications' => false,
                'email_notifications' => true,
            ]
        );

        $patient3 = User::firstOrCreate(
            ['email' => 'rachid.elmouden@gmail.com'],
            [
                'name' => 'Rachid Elmouden',
                'phone' => '+212663456789',
                'password' => Hash::make('password'),
                'cin' => 'OP345678',
                'dob' => '1978-11-30',
                'gender' => 'male',
                'address' => '789 Rue de la Liberté',
                'city' => 'Marrakech',
                'postal_code' => '40000',
                'is_verified' => true,
                'email_verified_at' => now(),
                'phone_verified_at' => now(),
                'locale' => 'fr',
            ]
        );
        $patient3->assignRole('patient');
        Patient::firstOrCreate(
            ['user_id' => $patient3->id],
            [
                'insurance_type' => 'none',
                'insurance_coverage_percentage' => 0.00,
                'medical_history' => 'Hypertension',
                'current_medications' => 'Amlodipine 5mg',
                'sms_notifications' => true,
                'whatsapp_notifications' => true,
                'email_notifications' => false,
            ]
        );
    }
}
