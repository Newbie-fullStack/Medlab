<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class StaffResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'user_id' => $this->user_id,
            'department' => $this->department,
            'employee_id' => $this->employee_id,
            'shift' => $this->shift,
            'hire_date' => $this->hire_date?->format('Y-m-d'),
        ];
    }
}
