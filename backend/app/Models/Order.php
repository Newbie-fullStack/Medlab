<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    protected $guarded = [];

    protected $casts = [
        'total_price'        => 'decimal:2',
        'insurance_coverage' => 'decimal:2',
        'patient_amount'     => 'decimal:2',
        'is_urgent'          => 'boolean',
    ];

    public function patient()   { return $this->belongsTo(Patient::class); }
    public function doctor()    { return $this->belongsTo(Doctor::class); }
    public function appointment(){ return $this->belongsTo(Appointment::class); }
    public function items()     { return $this->hasMany(OrderItem::class); }
    public function invoice()   { return $this->hasOne(Invoice::class); }
    public function samples()   { return $this->hasMany(Sample::class); }
}
