<?php

namespace App\Http\Controllers;

use App\Services\CountryService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CountryController extends Controller
{
    protected $countryService;

    public function __construct(CountryService $countryService)
    {
        $this->countryService = $countryService;
    }

    public function index(Request $request)
    {
        $page = max(1, (int) $request->query('page', 1));

        $perPage = 25;
        $offset = ($page - 1) * $perPage;

        // Get search and region filters from the URL.
        $search = trim($request->query('search', ''));
        $region = $request->query('region', 'All');

        // Prevent excessively long search queries.
        $search = mb_substr($search, 0, 100);

        // Measure service execution time.
        $startTime = microtime(true);

        $result = $this->countryService->getAllCountries(
            $offset,
            $perPage,
            $search,
            $region
        );

        $endTime = microtime(true);
        $serviceTime = ($endTime - $startTime) * 1000;

        \Log::info('Country Service Performance', [
            'page' => $page,
            'search' => $search,
            'region' => $region,
            'service_time_ms' => round($serviceTime, 3),
        ]);

        $countries = $result['countries'];
        $total = $result['meta']['total'] ?? 0;

        return Inertia::render('Countries/Index', [
            'countries' => $countries,

            'pagination' => [
                'current_page' => $page,
                'per_page' => $perPage,
                'total' => $total,
                'last_page' => (int) ceil($total / $perPage),
            ],

            'filters' => [
                'search' => $search,
                'region' => $region,
            ],
        ]);
    }
}
