<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class DoctorResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'user_id' => $this->user_id,
            'inpe_number' => $this->inpe_number,
            'specialty' => $this->specialty,
            'clinic_name' => $this->clinic_name,
            'clinic_address' => $this->clinic_address,
            'clinic_phone' => $this->clinic_phone,
            'is_verified' => $this->is_verified,
            'verified_at' => $this->verified_at?->toISOString(),
        ];
    }
}
