<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Vocabulary;
class VocabularySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run()
    {
        Vocabulary::insert([
            [
                'word' => '사랑',
                'meaning' => 'cinta',
                'romanization' => 'sarang',
                'example_sentence' => '사랑해요'
            ],
            [
                'word' => '보고 싶다',
                'meaning' => 'aku merindukanmu',
                'romanization' => 'bogo sipda',
                'example_sentence' => '너를 보고 싶다'
            ],
            [
                'word' => '안녕',
                'meaning' => 'halo / selamat tinggal',
                'romanization' => 'annyeong',
                'example_sentence' => '안녕!'
            ],
        ]);
    }
}
