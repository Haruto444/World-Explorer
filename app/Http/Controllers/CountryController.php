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

    $result = $this->countryService->getAllCountries(
        $offset,
        $perPage
    );

    $countries = $result['countries'];

    $total = 254;

    return Inertia::render('Countries/Index', [
        'countries' => $countries,

        'pagination' => [
            'current_page' => $page,
            'per_page' => $perPage,
            'total' => $total,
            'last_page' => (int) ceil($total / $perPage),
        ],
    ]);
}
}


