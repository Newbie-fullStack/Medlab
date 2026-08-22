<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Patient extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'user_id',
        'insurance_type',
        'insurance_number',
        'insurance_card_path',
        'insurance_coverage_percentage',
        'medical_history',
        'allergies',
        'current_medications',
        'emergency_contact_name',
        'emergency_contact_phone',
        'sms_notifications',
        'whatsapp_notifications',
        'email_notifications',
    ];

    protected $casts = [
        'insurance_coverage_percentage' => 'decimal:2',
        'sms_notifications' => 'boolean',
        'whatsapp_notifications' => 'boolean',
        'email_notifications' => 'boolean',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function familyMembers()
    {
        return $this->hasMany(FamilyMember::class);
    }

    public function appointments()
    {
        return $this->hasMany(Appointment::class);
    }

    public function orders()
    {
        return $this->hasMany(Order::class);
    }

    public function invoices()
    {
        return $this->hasMany(Invoice::class);
    }
}
