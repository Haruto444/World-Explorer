<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class FavoriteFactory extends Factory
{
    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'country_code' => strtoupper(fake()->unique()->lexify('???')),
            'country_name' => fake()->country(),
            'region' => fake()->randomElement(['Asia', 'Europe', 'Africa', 'Americas', 'Oceania']),
            'capital' => fake()->city(),
            'flag_url' => null,
            'flag_emoji' => '🏳️',
            'note' => fake()->optional()->sentence(),
        ];
    }
}
