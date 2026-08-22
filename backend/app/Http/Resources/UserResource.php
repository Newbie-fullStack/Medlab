<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UserResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'email' => $this->email,
            'phone' => $this->phone,
            'cin' => $this->cin,
            'dob' => $this->dob?->format('Y-m-d'),
            'gender' => $this->gender,
            'address' => $this->address,
            'city' => $this->city,
            'postal_code' => $this->postal_code,
            'avatar' => $this->avatar,
            'is_verified' => $this->is_verified,
            'email_verified_at' => $this->email_verified_at?->toISOString(),
            'phone_verified_at' => $this->phone_verified_at?->toISOString(),
            'two_factor_enabled' => $this->two_factor_enabled,
            'locale' => $this->locale,
            'roles' => $this->roles->pluck('name'),
            'permissions' => $this->getAllPermissions()->pluck('name'),
            'patient' => $this->whenLoaded('patient', fn() => new PatientResource($this->patient)),
            'doctor' => $this->whenLoaded('doctor', fn() => new DoctorResource($this->doctor)),
            'staff' => $this->whenLoaded('staff', fn() => new StaffResource($this->staff)),
            'created_at' => $this->created_at->toISOString(),
            'updated_at' => $this->updated_at->toISOString(),
        ];
    }
}
