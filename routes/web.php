<?php

use App\Http\Controllers\ReleaseController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', [ReleaseController::class, 'index'])->name('releases.index');
Route::get('/releases/{release}', [ReleaseController::class, 'show'])->name('releases.show');