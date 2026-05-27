<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Flashcard;
use App\Models\Progress;

class ProgressController extends Controller
{
    // 📊 GET progress user
    public function index()
    {
        $user = auth()->user();

        $totalLearned = Flashcard::where('user_id', $user->id)
            ->where('status', '!=', 'new')
            ->count();

        $totalMastered = Flashcard::where('user_id', $user->id)
            ->where('status', 'mastered')
            ->count();

        $progress = Progress::updateOrCreate(
            ['user_id' => $user->id],
            [
                'total_learned' => $totalLearned,
                'total_mastered' => $totalMastered,
            ]
        );

        return response()->json($progress);
    }
}