<?php

use App\Http\Controllers\FavoriteController;
use Illuminate\Support\Facades\Route;

// Every CRUD route requires a logged-in user.
Route::middleware(['auth'])->group(function () {
    Route::get('favorites', [FavoriteController::class, 'index'])->name('favorites.index');
    Route::post('favorites', [FavoriteController::class, 'store'])->name('favorites.store');
    Route::patch('favorites/{favorite}', [FavoriteController::class, 'update'])->name('favorites.update');
    Route::delete('favorites/{favorite}', [FavoriteController::class, 'destroy'])->name('favorites.destroy');
});
