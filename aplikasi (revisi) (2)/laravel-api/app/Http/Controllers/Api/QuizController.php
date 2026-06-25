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
            'mahir' => 60,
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
                'romanization' => $vocab->romanization,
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

    // Listening Quiz
    public function listeningQuiz(Request $request)
    {
        $level = $request->level ?? 'pemula';

        // jumlah soal per level
        $totalQuestions = match ($level) {
            'pemula' => 10,
            'menengah' => 30,
            'mahir' => 60,
            default => 10
        };

        // ambil vocab random
        $vocabularies = Vocabulary::where('level', $level)
            ->whereNotNull('audio') // pastikan audio ada
            ->inRandomOrder()
            ->limit($totalQuestions)
            ->get();

        $questions = [];

        foreach ($vocabularies as $vocab) {
            // pilihan jawaban salah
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
                // soal listening
                'word' => $vocab->word,
                // audio
                'audio' => asset('storage/' . $vocab->audio),
                // pilihan jawaban
                'options' => $options,
                // jawaban benar
                'answer' => $vocab->meaning,
                // arti
                'meaning' => $vocab->meaning
            ];
        }

        return response()->json([
            'level' => $level,
            'total_questions' => count($questions),
            'questions' => $questions
        ]);
    } // END Listening Quiz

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