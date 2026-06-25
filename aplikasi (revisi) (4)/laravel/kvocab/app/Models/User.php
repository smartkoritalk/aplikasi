<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

// ✅ tambahkan ini
use Laravel\Sanctum\HasApiTokens;

// ✅ import model relasi (biar rapi & jelas)
use App\Models\Flashcard;
use App\Models\Progress;
use App\Models\Quiz;

class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = [
        'name',
        'email',
        'password',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * RELATIONSHIPS
     */

    public function flashcards()
    {
        return $this->hasMany(Flashcard::class);
    }

    public function progress()
    {
        return $this->hasOne(Progress::class);
    }

    public function quizzes()
    {
        return $this->hasMany(Quiz::class);
    }

    /**
     * ATTRIBUTES CAST
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }
}