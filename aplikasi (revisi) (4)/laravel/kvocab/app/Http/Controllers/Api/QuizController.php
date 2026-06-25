<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Vocabulary;
use App\Models\Quiz;
use App\Models\QuizAnswer;
use App\Services\GamificationService;

class QuizController extends Controller
{
    // 🎮 START QUIZ (generate soal)
    public function start(Request $request)
    {
        $level = $request->level;

        // jumlah soal berdasarkan level bisa atur soal sesuai yang kamu mau
        $totalQuestions = match ($level) {
            'pemula' => 10,
            'menengah' => 30,
            'mahir' => 50,
            default => 10
        };

        // ambil vocab sesuai level
        $vocabularies = Vocabulary::where('level', $level)
            ->inRandomOrder()
            ->limit($totalQuestions)
            ->get();

        $questions = [];

        foreach ($vocabularies as $vocab) {

            // ambil pilihan salah
            $options = Vocabulary::where('id', '!=', $vocab->id)
                ->where('level', $level)
                ->inRandomOrder()
                ->limit(3)
                ->pluck('meaning')
                ->toArray();

            // jawaban benar
            $options[] = $vocab->meaning;

            shuffle($options);

            $questions[] = [
                'vocabulary_id' => $vocab->id,
                'question' => $vocab->word,
                'options' => $options,
                'answer' => $vocab->meaning
            ];
        }

    return response()->json([
        'level' => $level,
        'total_questions' => $totalQuestions,
        'questions' => $questions
    ]);
}

    // 🎯 SUBMIT QUIZ
    public function submit(Request $request)
    {
        $request->validate([
            'answers' => 'required|array'
        ]);

        $score = 0;

        $quiz = Quiz::create([
            'user_id' => auth()->id(),
            'score' => 0
        ]);

        // ✅ init gamification
        $gamification = new GamificationService();

        foreach ($request->answers as $ans) {

            $vocab = Vocabulary::find($ans['vocabulary_id']);

            if (!$vocab) continue; // safety

            $isCorrect = $vocab->meaning === $ans['answer'];

            if ($isCorrect) {
                $score++;

                // 🎮 TAMBAH XP
                $gamification->addXP(auth()->id(), 10);
            }

            QuizAnswer::create([
                'quiz_id' => $quiz->id,
                'vocabulary_id' => $vocab->id,
                'is_correct' => $isCorrect
            ]);
        }

        $quiz->update(['score' => $score]);

        return response()->json([
            'score' => $score,
            'total' => count($request->answers)
        ]);
    }
}