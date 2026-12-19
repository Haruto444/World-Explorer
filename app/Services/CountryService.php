<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Cache;

class CountryService
{
    public function getAllCountries($offset = 0, $limit = 25)
    {
        $cacheKey = "countries.page.{$offset}.{$limit}";
        $fallbackKey = "countries.fallback.{$offset}.{$limit}";

        try {
            $result = Cache::remember(
                $cacheKey,
                3600,
                function () use ($offset, $limit, $fallbackKey) {

                    $response = Http::timeout(20)
                        ->withToken(config('services.rest_countries.key'))
                        ->get('https://api.restcountries.com/countries/v5', [
                            'limit' => $limit,
                            'offset' => $offset,
                            'response_fields' => 'names.common,codes.alpha_2,flag.url_png,flag.emoji,flag.description,capitals,population,region',
                        ]);

                    $response->throw();

                    $data = [
                        'countries' => $response->json('data.objects', []),
                        'meta' => $response->json('data.meta', []),
                    ];

                    // Save the latest successful response for fallback.
                    Cache::put($fallbackKey, $data, 86400);

                    return $data;
                }
            );

            return $result;

        } catch (\Throwable $e) {

            // Use the previous successful response if the API fails.
            return Cache::get($fallbackKey, [
                'countries' => [],
                'meta' => [],
            ]);
        }
    }
}
