<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage; // Tambahkan import ini di atas

class UserController extends Controller
{
    public function uploadPhoto(Request $request)
    {
        $request->validate([
            'photo' => 'required|image|mimes:jpg,jpeg,png|max:2048'
        ]);

        $user = auth()->user();

        if ($request->hasFile('photo')) {
            // 1. (Opsional) Hapus foto lama di storage jika ada agar tidak memenuhi hosting
            if ($user->photo && Storage::disk('public')->exists($user->photo)) {
                Storage::disk('public')->delete($user->photo);
            }

            // 2. Simpan file baru ke folder 'profiles' di disk 'public'
            $path = $request->file('photo')->store('profiles', 'public');

            $user->photo = $path;
            $user->save();
        }

        return response()->json([
            'message' => 'Photo uploaded',
            // 3. Kembalikan URL utuh ke Ionic (Contoh: https://api.smartkoritalk.my.id/storage/profiles/xxx.png)
            'photo' => asset('storage/' . $path) 
        ]);
    }
}