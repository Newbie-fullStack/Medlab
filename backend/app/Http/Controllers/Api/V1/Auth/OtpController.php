<?php

namespace App\Http\Controllers\Api\V1\Auth;

use App\Http\Controllers\Controller;
use App\Http\Resources\UserResource;
use App\Models\User;
use App\Services\OtpService;
use Illuminate\Http\Request;

class OtpController extends Controller
{
    public function __construct(
        protected OtpService $otpService
    ) {}

    public function verifyEmail(Request $request)
    {
        $request->validate([
            'identifier' => 'required|email',
            'otp' => 'required|string|size:6',
        ]);

        $verified = $this->otpService->verifyOtp(
            $request->identifier,
            $request->otp,
            'email',
            'registration'
        );

        if (!$verified) {
            return response()->json([
                'success' => false,
                'message' => 'Code de vérification invalide ou expiré',
            ], 400);
        }

        $user  = User::where('email', $request->identifier)
                     ->with(['patient', 'doctor', 'staff', 'roles', 'permissions'])
                     ->firstOrFail();
        $token = $user->createToken('auth-token')->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'Email vérifié avec succès',
            'data'    => [
                'user'  => new UserResource($user),
                'token' => $token,
            ],
        ]);
    }

    public function verifyPhone(Request $request)
    {
        $request->validate([
            'identifier' => 'required|string',
            'otp' => 'required|string|size:6',
        ]);

        $verified = $this->otpService->verifyOtp(
            $request->identifier,
            $request->otp,
            'phone',
            'registration'
        );

        if (!$verified) {
            return response()->json([
                'success' => false,
                'message' => 'Code de vérification invalide ou expiré',
            ], 400);
        }

        return response()->json([
            'success' => true,
            'message' => 'Téléphone vérifié avec succès',
        ]);
    }

    public function resend(Request $request)
    {
        $request->validate([
            'identifier' => 'required|string',
            'type' => 'required|in:email,phone',
            'purpose' => 'required|in:registration,password_reset',
        ]);

        $this->otpService->resendOtp(
            $request->identifier,
            $request->type,
            $request->purpose
        );

        return response()->json([
            'success' => true,
            'message' => 'Code de vérification renvoyé',
        ]);
    }
}
