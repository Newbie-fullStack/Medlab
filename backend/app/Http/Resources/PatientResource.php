<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PatientResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'user_id' => $this->user_id,
            'insurance_type' => $this->insurance_type,
            'insurance_number' => $this->insurance_number,
            'insurance_coverage_percentage' => $this->insurance_coverage_percentage,
            'medical_history' => $this->medical_history,
            'allergies' => $this->allergies,
            'current_medications' => $this->current_medications,
            'emergency_contact_name' => $this->emergency_contact_name,
            'emergency_contact_phone' => $this->emergency_contact_phone,
            'sms_notifications' => $this->sms_notifications,
            'whatsapp_notifications' => $this->whatsapp_notifications,
            'email_notifications' => $this->email_notifications,
        ];
    }
}
