<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Flashcard;

class FlashcardController extends Controller
{
    // ✅ GET semua flashcard user
    public function index()
    {
        return auth()->user()
            ->flashcards()
            ->with('vocabulary')
            ->get();
    }

    // ✅ Tambah flashcard
    public function store(Request $request)
    {
        $request->validate([
            'vocabulary_id' => 'required|exists:vocabularies,id'
        ]);

        // 🔥 Cegah duplikat
        $exists = Flashcard::where('user_id', auth()->id())
            ->where('vocabulary_id', $request->vocabulary_id)
            ->exists();

        if ($exists) {
            return response()->json([
                'message' => 'Flashcard sudah ada'
            ], 400);
        }

        $flashcard = Flashcard::create([
            'user_id' => auth()->id(),
            'vocabulary_id' => $request->vocabulary_id,
            'status' => 'new'
        ]);

        return response()->json($flashcard, 201);
    }

    // ✅ Update status (learning / mastered)
    public function update(Request $request, $id)
    {
        $request->validate([
            'status' => 'required|in:new,learning,mastered'
        ]);

        $flashcard = Flashcard::where('user_id', auth()->id())
            ->findOrFail($id);

        $flashcard->update([
            'status' => $request->status
        ]);

        return $flashcard;
    }

    // ✅ Hapus flashcard
    public function destroy($id)
    {
        $flashcard = Flashcard::where('user_id', auth()->id())
            ->findOrFail($id);

        $flashcard->delete();

        return response()->json([
            'message' => 'Flashcard dihapus'
        ]);
    }
}