<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\PasswordOtp;
use App\Models\User;
use App\Notifications\SendOtpNotification;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class PasswordResetController extends Controller
{
    /**
     * Request OTP
     */
    public function forgotPassword(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'email' => ['required', 'email'],
        ]);

        $user = User::query()
            ->where('email', $validated['email'])
            ->first();

        if (! $user) {
            throw ValidationException::withMessages([
                'email' => ['Email tidak terdaftar.'],
            ]);
        }

        // Hapus OTP lama yang belum dipakai
        PasswordOtp::query()
            ->where('email', $user->email)
            ->delete();

        // Generate OTP 6 digit
        $otp = (string) random_int(100000, 999999);

        // Simpan OTP
        PasswordOtp::query()->create([
            'email' => $user->email,
            'otp' => $otp,
            'expired_at' => now()->addMinutes(15),
        ]);

        // Kirim email
        $user->notify(new SendOtpNotification($otp));

        return response()->json([
            'success' => true,
            'message' => 'Kode OTP berhasil dikirim.',
        ]);
    }

    /**
     * Reset Password
     */
    public function resetPassword(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'email' => ['required', 'email'],
            'otp' => ['required', 'digits:6'],
            'password' => ['required', 'confirmed', 'min:8'],
        ]);

        $otpRecord = PasswordOtp::query()
            ->where('email', $validated['email'])
            ->where('otp', $validated['otp'])
            ->whereNull('used_at')
            ->latest()
            ->first();

        if (! $otpRecord) {
            throw ValidationException::withMessages([
                'otp' => ['OTP tidak valid.'],
            ]);
        }

        // Cek expired
        if ($otpRecord->expired_at->isPast()) {
            throw ValidationException::withMessages([
                'otp' => ['OTP sudah expired.'],
            ]);
        }

        $user = User::query()
            ->where('email', $validated['email'])
            ->first();

        if (! $user) {
            throw ValidationException::withMessages([
                'email' => ['User tidak ditemukan.'],
            ]);
        }

        // Update password
        $user->update([
            'password' => Hash::make($validated['password']),
            'remember_token' => Str::random(60),
        ]);

        // Tandai OTP sudah dipakai
        $otpRecord->update([
            'used_at' => now(),
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Password berhasil direset.',
        ]);
    }
}