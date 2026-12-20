<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('favorites', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            // country code from the countries API, e.g. "PH" or "PHL". This is the link back to the API.
            $table->string('country_code', 3);
            // Snapshot of API data so the favorite still renders if the API is down
            // or the country disappears/changes later (Step 5: data consistency).
            $table->string('country_name');
            $table->string('region')->nullable();
            $table->string('capital')->nullable();
            $table->unsignedBigInteger('population')->nullable();
            $table->string('flag_url')->nullable();
            $table->string('flag_emoji', 16)->nullable();
            // The user's own content (the "U" in CRUD).
            $table->text('note')->nullable();
            $table->timestamps();

            $table->unique(['user_id', 'country_code']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('favorites');
    }
};
