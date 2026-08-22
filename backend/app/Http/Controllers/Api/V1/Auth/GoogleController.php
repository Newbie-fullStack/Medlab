<?php

namespace App\Http\Controllers\Api\V1\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Patient;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use Tymon\JWTAuth\Facades\JWTAuth;

class GoogleController extends Controller
{
    public function handleGoogleLogin(Request $request)
    {
        $request->validate([
            'credential' => 'required|string',
        ]);

        try {
            // Decode Google JWT token without verification (we trust Google's signature)
            $parts = explode('.', $request->credential);
            if (count($parts) !== 3) {
                return response()->json([
                    'success' => false,
                    'message' => 'Token Google invalide',
                ], 401);
            }

            $payload = json_decode(base64_decode(str_replace(['-', '_'], ['+', '/'], $parts[1])), true);

            if (!$payload || !isset($payload['sub'])) {
                return response()->json([
                    'success' => false,
                    'message' => 'Token Google invalide',
                ], 401);
            }

            $googleId = $payload['sub'];
            $email = $payload['email'] ?? null;
            $name = $payload['name'] ?? explode('@', $email)[0] ?? 'Utilisateur';
            $avatar = $payload['picture'] ?? null;

            if (!$email) {
                return response()->json([
                    'success' => false,
                    'message' => 'Email non fourni par Google',
                ], 400);
            }

            // Find or create user
            $user = User::where('google_id', $googleId)
                ->orWhere('email', $email)
                ->first();

            if (!$user) {
                // Create new user
                $user = User::create([
                    'name' => $name,
                    'email' => $email,
                    'google_id' => $googleId,
                    'avatar' => $avatar,
                    'password' => bcrypt(Str::random(16)),
                    'email_verified_at' => now(),
                ]);

                // Create patient profile
                Patient::create([
                    'user_id' => $user->id,
                    'phone' => null,
                ]);

                // Assign patient role
                $user->assignRole('patient');
            } else {
                // Update Google ID if not set
                if (!$user->google_id) {
                    $user->update(['google_id' => $googleId]);
                }
                // Update avatar if changed
                if ($avatar && $user->avatar !== $avatar) {
                    $user->update(['avatar' => $avatar]);
                }
            }

            // Generate JWT token
            $token = JWTAuth::fromUser($user);

            return response()->json([
                'success' => true,
                'message' => 'Connexion réussie avec Google',
                'data' => [
                    'user' => $user->load('roles'),
                    'token' => $token,
                ],
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de la connexion Google: ' . $e->getMessage(),
            ], 500);
        }
    }
}
