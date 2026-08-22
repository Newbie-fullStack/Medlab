<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Appointment extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'patient_id',
        'family_member_id',
        'type',
        'slot_datetime',
        'status',
        'address',
        'latitude',
        'longitude',
        'prescription_path',
        'notes',
        'special_instructions',
        'nurse_id',
        'confirmed_at',
        'collected_at',
        'cancelled_at',
        'cancellation_reason',
        'reminder_24h_sent',
        'reminder_1h_sent',
    ];

    protected $casts = [
        'slot_datetime' => 'datetime',
        'confirmed_at' => 'datetime',
        'collected_at' => 'datetime',
        'cancelled_at' => 'datetime',
        'latitude' => 'decimal:8',
        'longitude' => 'decimal:8',
        'reminder_24h_sent' => 'boolean',
        'reminder_1h_sent' => 'boolean',
    ];

    public function patient()
    {
        return $this->belongsTo(Patient::class);
    }

    public function familyMember()
    {
        return $this->belongsTo(FamilyMember::class);
    }

    public function nurse()
    {
        return $this->belongsTo(User::class, 'nurse_id');
    }

    public function sample()
    {
        return $this->hasOne(Sample::class);
    }

    public function order()
    {
        return $this->hasOne(Order::class);
    }

    public function scopeUpcoming($query)
    {
        return $query->where('slot_datetime', '>', now())
            ->whereIn('status', ['pending', 'confirmed']);
    }

    public function scopeToday($query)
    {
        return $query->whereDate('slot_datetime', today());
    }

    public function scopeNeedsReminder($query, $hours)
    {
        $column = $hours === 24 ? 'reminder_24h_sent' : 'reminder_1h_sent';
        
        return $query->where('slot_datetime', '>', now())
            ->where('slot_datetime', '<=', now()->addHours($hours))
            ->where($column, false)
            ->whereIn('status', ['pending', 'confirmed']);
    }
}
