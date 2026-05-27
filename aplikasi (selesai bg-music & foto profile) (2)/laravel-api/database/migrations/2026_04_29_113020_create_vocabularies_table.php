<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up()
    {
        Schema::create('vocabularies', function (Blueprint $table) {
            $table->id();
            $table->string('word', 255);
            $table->string('meaning', 255);
            $table->string('romanization', 255);
            $table->string('level', 100);
            $table->string('audio', 255);
            $table->timestamps();

            // ✅ TARUH DI SINI
            $table->index('word');
        });
    }
    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('vocabularies');
    }
};
