<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Content extends Model
{
    protected $fillable = ['title', 'type', 'source'];

    public function vocabularies()
    {
        return $this->belongsToMany(Vocabulary::class, 'content_vocabularies');
    }
}