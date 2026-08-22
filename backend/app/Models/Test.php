<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Laravel\Scout\Searchable;

class Test extends Model
{
    use HasFactory, SoftDeletes, Searchable;

    protected $fillable = [
        'category_id',
        'code',
        'name_fr',
        'name_ar',
        'name_en',
        'description_fr',
        'description_ar',
        'description_en',
        'preparation_fr',
        'preparation_ar',
        'preparation_en',
        'price',
        'turnaround_hours',
        'sample_type',
        'sample_volume',
        'container_type',
        'requires_fasting',
        'is_active',
        'is_urgent_available',
        'urgent_price',
        'urgent_turnaround_hours',
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'urgent_price' => 'decimal:2',
        'requires_fasting' => 'boolean',
        'is_active' => 'boolean',
        'is_urgent_available' => 'boolean',
    ];

    public function category()
    {
        return $this->belongsTo(TestCategory::class, 'category_id');
    }

    public function referenceRanges()
    {
        return $this->hasMany(TestReferenceRange::class);
    }

    public function panels()
    {
        return $this->belongsToMany(TestPanel::class, 'test_panel_items', 'test_id', 'panel_id');
    }

    public function results()
    {
        return $this->hasMany(Result::class);
    }

    public function getReferenceRange($gender, $age)
    {
        return $this->referenceRanges()
            ->where(function ($query) use ($gender) {
                $query->where('gender', $gender)
                    ->orWhere('gender', 'both');
            })
            ->where('age_min', '<=', $age)
            ->where('age_max', '>=', $age)
            ->first();
    }

    public function toSearchableArray()
    {
        return [
            'id' => $this->id,
            'code' => $this->code,
            'name_fr' => $this->name_fr,
            'name_ar' => $this->name_ar,
            'name_en' => $this->name_en,
            'category' => $this->category->name_fr ?? '',
        ];
    }
}
