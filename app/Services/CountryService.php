<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Cache;

class CountryService
{
    public function getAllCountries($offset = 0, $limit = 25)
    {
        return Cache::remember("countries.page.{$offset}.{$limit}", 3600, function () use ($offset, $limit) {

            $response = Http::timeout(20)
                ->withToken(config('services.rest_countries.key'))
                ->get('https://api.restcountries.com/countries/v5', [
                    'limit' => $limit,
                    'offset' => $offset,
                    'response_fields' => 'names.common,codes.alpha_2,flag.url_png,flag.emoji,flag.description,capitals,population,region',
                ]);

            if ($response->successful()) {
                return [
                    'countries' => $response->json('data.objects', []),
                    'meta' => $response->json('data.meta', []),
                ];
            }

            return [
                'countries' => [],
                'meta' => [],
            ];
        });
    }
}
