<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Vocabulary extends Model
{
    protected $fillable = ['word', 'meaning', 'romanization', 'example_sentence'];

    public function contents()
    {
        return $this->belongsToMany(Content::class, 'content_vocabularies');
    }

    public function flashcards()
    {
        return $this->hasMany(Flashcard::class);
    }
}