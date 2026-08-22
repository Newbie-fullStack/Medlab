<?php

namespace Database\Seeders;

use App\Models\Appointment;
use App\Models\Patient;
use App\Models\User;
use Illuminate\Database\Seeder;

class AppointmentSeeder extends Seeder
{
    public function run(): void
    {
        $patient1 = Patient::whereHas('user', function ($query) {
            $query->where('email', 'mohammed.alami@gmail.com');
        })->first();

        $patient2 = Patient::whereHas('user', function ($query) {
            $query->where('email', 'amina.benkirane@gmail.com');
        })->first();

        $nurse = User::whereHas('roles', function ($query) {
            $query->where('name', 'nurse');
        })->first();

        // Upcoming appointments
        Appointment::firstOrCreate(
            [
                'patient_id' => $patient1?->id,
                'slot_datetime' => now()->addDays(3)->setTime(10, 0),
                'type' => 'lab',
            ],
            [
                'status' => 'confirmed',
                'notes' => 'Bilan lipidique complet',
                'confirmed_at' => now(),
            ]
        );

        Appointment::firstOrCreate(
            [
                'patient_id' => $patient1?->id,
                'slot_datetime' => now()->addDays(6)->setTime(14, 30),
                'type' => 'home',
            ],
            [
                'status' => 'pending',
                'address' => '123 Rue Mohammed V, Casablanca',
                'latitude' => 33.5731,
                'longitude' => -7.5898,
                'notes' => 'NFS',
                'nurse_id' => $nurse?->id,
            ]
        );

        Appointment::firstOrCreate(
            [
                'patient_id' => $patient2?->id,
                'slot_datetime' => now()->addDays(2)->setTime(9, 0),
                'type' => 'lab',
            ],
            [
                'status' => 'confirmed',
                'notes' => 'Glycémie à jeun',
                'confirmed_at' => now(),
            ]
        );

        // Past appointments
        Appointment::firstOrCreate(
            [
                'patient_id' => $patient1?->id,
                'slot_datetime' => now()->subDays(10)->setTime(11, 0),
                'type' => 'lab',
            ],
            [
                'status' => 'ready',
                'notes' => 'Bilan hépatique',
                'confirmed_at' => now()->subDays(11),
                'collected_at' => now()->subDays(10)->setTime(11, 15),
            ]
        );

        Appointment::firstOrCreate(
            [
                'patient_id' => $patient2?->id,
                'slot_datetime' => now()->subDays(15)->setTime(15, 0),
                'type' => 'home',
            ],
            [
                'status' => 'ready',
                'address' => '456 Avenue Hassan II, Rabat',
                'latitude' => 34.0209,
                'longitude' => -6.8416,
                'notes' => 'Créatinine',
                'nurse_id' => $nurse?->id,
                'confirmed_at' => now()->subDays(16),
                'collected_at' => now()->subDays(15)->setTime(15, 20),
            ]
        );
    }
}
