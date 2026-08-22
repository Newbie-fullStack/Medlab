<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Result extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'order_item_id',
        'sample_id',
        'test_id',
        'value',
        'unit',
        'status',
        'is_abnormal',
        'is_critical',
        'comment',
        'tech_id',
        'bio_id',
        'tech_validated_at',
        'bio_validated_at',
        'previous_value',
        'delta_percentage',
        'delta_check_flagged',
    ];

    protected $casts = [
        'is_abnormal' => 'boolean',
        'is_critical' => 'boolean',
        'delta_check_flagged' => 'boolean',
        'delta_percentage' => 'decimal:2',
        'tech_validated_at' => 'datetime',
        'bio_validated_at' => 'datetime',
    ];

    public function orderItem()
    {
        return $this->belongsTo(OrderItem::class);
    }

    public function sample()
    {
        return $this->belongsTo(Sample::class);
    }

    public function test()
    {
        return $this->belongsTo(Test::class);
    }

    public function technician()
    {
        return $this->belongsTo(User::class, 'tech_id');
    }

    public function biologist()
    {
        return $this->belongsTo(User::class, 'bio_id');
    }

    public function scopePendingValidation($query)
    {
        return $query->where('status', 'pending');
    }

    public function scopeTechValidated($query)
    {
        return $query->where('status', 'tech_validated');
    }

    public function scopeBioValidated($query)
    {
        return $query->where('status', 'bio_validated');
    }

    public function scopeCritical($query)
    {
        return $query->where('is_critical', true);
    }

    public function checkIfAbnormal()
    {
        $patient = $this->orderItem->order->patient;
        $age = $patient->user->dob ? $patient->user->dob->age : 0;
        $gender = $patient->user->gender;

        $referenceRange = $this->test->getReferenceRange($gender, $age);

        if (!$referenceRange || !$this->value) {
            return false;
        }

        $value = (float) $this->value;
        $min = $referenceRange->min_value ? (float) $referenceRange->min_value : null;
        $max = $referenceRange->max_value ? (float) $referenceRange->max_value : null;

        if ($min !== null && $value < $min) {
            return true;
        }

        if ($max !== null && $value > $max) {
            return true;
        }

        return false;
    }

    public function checkIfCritical()
    {
        $patient = $this->orderItem->order->patient;
        $age = $patient->user->dob ? $patient->user->dob->age : 0;
        $gender = $patient->user->gender;

        $referenceRange = $this->test->getReferenceRange($gender, $age);

        if (!$referenceRange || !$this->value) {
            return false;
        }

        $value = (float) $this->value;
        $criticalLow = $referenceRange->critical_low ? (float) $referenceRange->critical_low : null;
        $criticalHigh = $referenceRange->critical_high ? (float) $referenceRange->critical_high : null;

        if ($criticalLow !== null && $value <= $criticalLow) {
            return true;
        }

        if ($criticalHigh !== null && $value >= $criticalHigh) {
            return true;
        }

        return false;
    }
}
