<?php

namespace Tests\Feature;

use App\Models\Favorite;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class FavoriteTest extends TestCase
{
    use RefreshDatabase;

    private function payload(array $overrides = []): array
    {
        return array_merge([
            'country_code' => 'PH',
            'country_name' => 'Philippines',
            'region' => 'Asia',
            'capital' => 'Manila',
            'flag_url' => 'https://flagcdn.com/w320/ph.png',
            'flag_emoji' => '🇵🇭',
        ], $overrides);
    }

    public function test_guests_are_redirected_to_login(): void
    {
        $this->get('/favorites')->assertRedirect('/login');
        $this->post('/favorites', $this->payload())->assertRedirect('/login');
    }

    public function test_user_can_create_and_list_favorites(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)->post('/favorites', $this->payload())->assertRedirect();
        $this->assertDatabaseHas('favorites', ['user_id' => $user->id, 'country_code' => 'PH']);

        $this->actingAs($user)->get('/favorites')->assertOk();
    }

    public function test_duplicate_favorite_is_not_created_twice(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)->post('/favorites', $this->payload());
        $this->actingAs($user)->post('/favorites', $this->payload());

        $this->assertSame(1, Favorite::count());
    }

    public function test_invalid_input_is_rejected(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)->post('/favorites', ['country_code' => 'X'])
            ->assertSessionHasErrors(['country_code', 'country_name']);
    }

    public function test_user_can_update_own_note(): void
    {
        $user = User::factory()->create();
        $fav = Favorite::factory()->for($user)->create();

        $this->actingAs($user)->patch("/favorites/{$fav->id}", ['note' => 'Visit in 2027'])->assertRedirect();

        $this->assertSame('Visit in 2027', $fav->fresh()->note);
    }

    public function test_user_cannot_update_or_delete_someone_elses_favorite(): void
    {
        $owner = User::factory()->create();
        $other = User::factory()->create();
        $fav = Favorite::factory()->for($owner)->create(['note' => 'mine']);

        $this->actingAs($other)->patch("/favorites/{$fav->id}", ['note' => 'hacked'])->assertForbidden();
        $this->actingAs($other)->delete("/favorites/{$fav->id}")->assertForbidden();

        $this->assertSame('mine', $fav->fresh()->note);
    }

    public function test_user_can_delete_own_favorite(): void
    {
        $user = User::factory()->create();
        $fav = Favorite::factory()->for($user)->create();

        $this->actingAs($user)->delete("/favorites/{$fav->id}")->assertRedirect();

        $this->assertDatabaseMissing('favorites', ['id' => $fav->id]);
    }

    public function test_index_only_shows_own_favorites(): void
    {
        $user = User::factory()->create();
        $other = User::factory()->create();
        Favorite::factory()->for($user)->count(2)->create();
        Favorite::factory()->for($other)->count(3)->create();

        $this->actingAs($user)->get('/favorites')
            ->assertInertia(fn ($page) => $page->has('favorites.data', 2));
    }
}
