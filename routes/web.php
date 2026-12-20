<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CountryController;

Route::get('/', function () {
    return redirect('/countries');
});

Route::get('/countries', [CountryController::class, 'index'])
    ->name('countries.index');

require __DIR__.'/favorites.php';
require __DIR__.'/auth.php';