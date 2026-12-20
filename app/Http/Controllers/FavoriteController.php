<?php

namespace App\Http\Controllers;

use App\Models\Favorite;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class FavoriteController extends Controller
{
    // READ: only the logged-in user's favorites.
    public function index(Request $request): Response
    {
        $favorites = $request->user()
            ->favorites()
            ->latest()
            ->paginate(12)
            ->withQueryString();

            return Inertia::render('Favorites/Index', [
            'favorites' => $favorites,
        ]);
    }

    // CREATE: save a country from the API (snapshot stored locally).
    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'country_code' => ['required', 'string', 'between:2,3', 'alpha'],
            'country_name' => ['required', 'string', 'max:255'],
            'region' => ['nullable', 'string', 'max:255'],
            'capital' => ['nullable', 'string', 'max:255'],
            'population' => ['nullable', 'integer', 'min:0'],
            'flag_url' => ['nullable', 'url', 'max:500'],
            'flag_emoji' => ['nullable', 'string', 'max:16'],
            'note' => ['nullable', 'string', 'max:500'],
        ]);

        $data['country_code'] = strtoupper($data['country_code']);

        // firstOrCreate prevents duplicates (also enforced by a unique index).
        $request->user()->favorites()->firstOrCreate(
            ['country_code' => $data['country_code']],
            $data,
        );

        return back()->with('success', "{$data['country_name']} added to your favorites.");
    }

    // UPDATE: edit the personal note. Owner only.
    public function update(Request $request, Favorite $favorite): RedirectResponse
    {
        Gate::authorize('update', $favorite);

        $data = $request->validate([
            'note' => ['nullable', 'string', 'max:500'],
        ]);

        $favorite->update($data);

        return back()->with('success', 'Note updated.');
    }

    // DELETE: remove a favorite. Owner only.
    public function destroy(Favorite $favorite): RedirectResponse
    {
        Gate::authorize('delete', $favorite);

        $favorite->delete();

        return back()->with('success', 'Favorite removed.');
    }
}
