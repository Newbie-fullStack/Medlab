<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TestPanel extends Model
{
    protected $guarded = [];

    public function tests()
    {
        return $this->belongsToMany(Test::class, 'test_panel_items', 'panel_id', 'test_id');
    }
}
