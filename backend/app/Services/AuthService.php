<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Support\Facades\Hash;
use PragmaRX\Google2FA\Google2FA;

class AuthService
{
    public function __construct(
        protected OtpService $otpService
    ) {}

    public function register(array $data): User
    {
        $user = User::create([
            'name' => $data['name'],
            'email' => $data['email'],
            'phone' => $this->formatPhone($data['phone']),
            'password' => Hash::make($data['password']),
            'cin' => $data['cin'] ?? null,
            'dob' => $data['dob'] ?? null,
            'gender' => $data['gender'] ?? null,
            'address' => $data['address'] ?? null,
            'city' => $data['city'] ?? null,
            'locale' => $data['locale'] ?? 'fr',
        ]);

        // Assign default role
        $user->assignRole('patient');

        // Create patient profile
        $user->patient()->create([
            'insurance_type' => $data['insurance_type'] ?? 'none',
            'insurance_number' => $data['insurance_number'] ?? null,
        ]);

        return $user;
    }

    public function login(string $email, string $password, bool $remember = false): array
    {
        $user = User::where('email', $email)->first();

        if (!$user || !Hash::check($password, $user->password)) {
            return [
                'success' => false,
                'message' => 'Invalid credentials',
            ];
        }

        // Skip verification check in development
        // if (!$user->is_verified) {
        //     return [
        //         'success' => false,
        //         'message' => 'Please verify your email and phone first',
        //     ];
        // }

        $token = $user->createToken('auth-token')->plainTextToken;

        return [
            'success' => true,
            'user' => $user->load(['patient', 'doctor', 'staff', 'roles', 'permissions']),
            'token' => $token,
        ];
    }

    public function sendPasswordResetOtp(string $email): void
    {
        $user = User::where('email', $email)->firstOrFail();
        $this->otpService->sendPasswordResetOtp($user);
    }

    public function resetPassword(string $email, string $otp, string $newPassword): array
    {
        $user = User::where('email', $email)->firstOrFail();

        if (!$this->otpService->verifyOtp($email, $otp, 'email', 'password_reset')) {
            return [
                'success' => false,
                'message' => 'Invalid or expired OTP',
            ];
        }

        $user->update([
            'password' => Hash::make($newPassword),
        ]);

        // Revoke all tokens
        $user->tokens()->delete();

        return [
            'success' => true,
        ];
    }

    public function generate2FASecret(User $user): string
    {
        $google2fa = new Google2FA();
        $secret = $google2fa->generateSecretKey();

        $user->update([
            'two_factor_secret' => encrypt($secret),
        ]);

        return $secret;
    }

    public function get2FAQRCode(User $user, string $secret): string
    {
        $google2fa = new Google2FA();
        $appName = config('app.name');

        return $google2fa->getQRCodeUrl(
            $appName,
            $user->email,
            $secret
        );
    }

    public function verify2FA(User $user, string $code): bool
    {
        if (!$user->two_factor_secret) {
            return false;
        }

        $google2fa = new Google2FA();
        $secret = decrypt($user->two_factor_secret);

        $valid = $google2fa->verifyKey($secret, $code);

        if ($valid) {
            $user->update([
                'two_factor_enabled' => true,
            ]);
        }

        return $valid;
    }

    public function disable2FA(User $user): void
    {
        $user->update([
            'two_factor_enabled' => false,
            'two_factor_secret' => null,
        ]);
    }

    protected function formatPhone(string $phone): string
    {
        if (str_starts_with($phone, '+212')) {
            return $phone;
        }

        $phone = preg_replace('/[^0-9]/', '', $phone);

        if (!str_starts_with($phone, '212')) {
            $phone = str_starts_with($phone, '0') ? '212' . substr($phone, 1) : '212' . $phone;
        }

        return '+' . $phone;
    }
}
