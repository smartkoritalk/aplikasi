<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Content;

class ContentSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run()
    {
        Content::create([
            'title' => 'Spring Day',
            'type' => 'song',
            'source' => 'BTS'
        ]);

        Content::create([
            'title' => 'Crash Landing on You',
            'type' => 'drama',
            'source' => 'tvN'
        ]);
    }
}
