<?php

namespace App\Services;

use Illuminate\Support\Facades\Log;

class TwilioService
{
    public function sendSMS(string $to, string $message): bool
    {
        $sid = config('services.twilio.sid');
        $token = config('services.twilio.token');
        $from = config('services.twilio.from');

        if (empty($sid) || empty($token) || empty($from)) {
            Log::info("TwilioService: SMS suppressed (not configured). To: {$to}, Message: {$message}");
            return false;
        }

        try {
            $client = new \Twilio\Rest\Client($sid, $token);
            $client->messages->create($to, ['from' => $from, 'body' => $message]);
            return true;
        } catch (\Exception $e) {
            Log::error("TwilioService SMS failed: " . $e->getMessage());
            return false;
        }
    }
}
