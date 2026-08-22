<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class OrderItem extends Model
{
    protected $guarded = [];

    protected $casts = ['price' => 'decimal:2', 'is_urgent' => 'boolean'];

    public function order()   { return $this->belongsTo(Order::class); }
    public function test()    { return $this->belongsTo(Test::class); }
    public function results() { return $this->hasMany(Result::class); }
}
