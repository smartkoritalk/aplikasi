<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Content;
use App\Models\Vocabulary;

class ContentVocabularySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run()
    {
        $content = Content::first(); // Spring Day

        $vocabularies = Vocabulary::all();

        foreach ($vocabularies as $vocab) {
            $content->vocabularies()->attach($vocab->id);
        }
    }
}
