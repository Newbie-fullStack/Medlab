<?php

namespace App\Services;

use App\Models\OtpVerification;
use App\Models\User;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;

class OtpService
{
    public function sendEmailVerification(User $user): void
    {
        $otp = $this->generateOtp();

        OtpVerification::create([
            'identifier' => $user->email,
            'otp' => $otp,
            'type' => 'email',
            'purpose' => 'registration',
            'expires_at' => now()->addMinutes(config('app.otp_expiry_minutes', 10)),
        ]);

        // Send email
        try {
            Mail::to($user->email)->send(new \App\Mail\OtpVerificationMail($user, $otp));
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::warning('OTP email send failed: ' . $e->getMessage());
        }
    }

    public function sendPasswordResetOtp(User $user): void
    {
        $otp = $this->generateOtp();

        OtpVerification::create([
            'identifier' => $user->email,
            'otp' => $otp,
            'type' => 'email',
            'purpose' => 'password_reset',
            'expires_at' => now()->addMinutes(config('app.otp_expiry_minutes', 10)),
        ]);

        try {
            Mail::to($user->email)->send(new \App\Mail\PasswordResetOtpMail($user, $otp));
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::warning('Password reset OTP email failed: ' . $e->getMessage());
        }
    }

    public function verifyOtp(string $identifier, string $otp, string $type, string $purpose): bool
    {
        $verification = OtpVerification::where('identifier', $identifier)
            ->where('otp', $otp)
            ->where('type', $type)
            ->where('purpose', $purpose)
            ->where('verified', false)
            ->where('expires_at', '>', now())
            ->first();

        if (!$verification) {
            return false;
        }

        $verification->update([
            'verified' => true,
            'verified_at' => now(),
        ]);

        // Update user verification status
        if ($purpose === 'registration') {
            $user = User::where('email', $identifier)->first();

            if ($user) {
                $user->update([
                    'email_verified_at' => now(),
                    'is_verified'       => true,
                ]);
            }
        }

        return true;
    }

    public function resendOtp(string $identifier, string $type, string $purpose): void
    {
        // Invalidate previous OTPs
        OtpVerification::where('identifier', $identifier)
            ->where('type', $type)
            ->where('purpose', $purpose)
            ->where('verified', false)
            ->delete();

        $user = User::where('email', $identifier)->firstOrFail();

        if ($purpose === 'registration') {
            $this->sendEmailVerification($user);
        } else {
            $this->sendPasswordResetOtp($user);
        }
    }

    protected function generateOtp(): string
    {
        return str_pad((string) random_int(0, 999999), 6, '0', STR_PAD_LEFT);
    }
}
