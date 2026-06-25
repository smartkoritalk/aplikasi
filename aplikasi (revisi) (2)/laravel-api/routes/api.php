<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\FlashcardController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\QuizController;
use App\Http\Controllers\Api\ProgressController;
use App\Http\Controllers\Api\ForgotPasswordController;
use App\Http\Controllers\UserController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/flashcards', [FlashcardController::class, 'index']);
    Route::post('/flashcards', [FlashcardController::class, 'store']);
    Route::put('/flashcards/{id}', [FlashcardController::class, 'update']);
    Route::delete('/flashcards/{id}', [FlashcardController::class, 'destroy']);
});

// public route
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// protected route
Route::middleware('auth:sanctum')->post('/logout', [AuthController::class, 'logout']);

// Quiz
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/quiz/start', [QuizController::class, 'start']);
    Route::post('/quiz/submit', [QuizController::class, 'submit']);
});

// Listening Quiz
Route::get('/quiz/listening', [QuizController::class, 'listeningQuiz']);

// Progress
Route::middleware('auth:sanctum')->get('/progress', [ProgressController::class, 'index']);

// Forgot Password
Route::post('/forgot-password', [ForgotPasswordController::class, 'forgotPassword']);
Route::post('/reset-password', [ForgotPasswordController::class, 'resetPassword']);

// user profile photo upload
Route::middleware('auth:sanctum')->post('/upload-photo', [UserController::class, 'uploadPhoto']);