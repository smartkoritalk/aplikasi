<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Progress extends Model
{
    protected $table = 'progress';

    protected $fillable = [
        'user_id',
        'total_learned',
        'total_mastered',
        'streak_days'
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}