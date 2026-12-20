<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Cache;

class CountryService
{
    public function getAllCountries($offset = 0, $limit = 25, $search = '', $region = 'All')
    {
        $search = trim($search);

        // Include search and region in the cache key.
        $cacheKey = 'countries.' . md5(json_encode([
            'offset' => $offset,
            'limit' => $limit,
            'search' => $search,
            'region' => $region,
        ]));

        $fallbackKey = $cacheKey . '.fallback';

        try {
            $result = Cache::remember(
                $cacheKey,
                3600,
                function () use ($offset, $limit, $search, $region, $fallbackKey) {

                    $params = [
                        'limit' => $limit,
                        'offset' => $offset,
                        'response_fields' => 'names.common,codes.alpha_2,flag.url_png,flag.emoji,flag.description,capitals,population,region',
                    ];

                    if ($search !== '') {
                        $params['q'] = $search;
                    }

                    if ($region !== '' && $region !== 'All') {
                        $params['region'] = $region;
                    }

                    $response = Http::timeout(20)
                        ->withToken(config('services.rest_countries.key'))
                        ->get('https://api.restcountries.com/countries/v5', $params);

                    $response->throw();

                    $data = [
                        'countries' => $response->json('data.objects', []),
                        'meta' => $response->json('data.meta', []),
                    ];

                    // Save successful results for fallback.
                    Cache::put($fallbackKey, $data, 86400);

                    return $data;
                }
            );

            return $result;

        } catch (\Throwable $e) {

            return Cache::get($fallbackKey, [
                'countries' => [],
                'meta' => [],
            ]);
        }
    }
}
