<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\HomeRankController;

// Route::get('/', function () {
//     return view('contents.content-home');
// });
Route::get('/', [HomeRankController::class, 'index'])->name('HomeRankController.index');
Route::get('/getList', [HomeRankController::class, 'getList'])->name('HomeRankController.getList');
Route::get('/getBangHoi', [HomeRankController::class, 'getBangHoi'])->name('HomeRankController.getBangHoi');
Route::get('/getMonPhai', [HomeRankController::class, 'getMonPhai'])->name('HomeRankController.getMonPhai');
Route::post('/postMonPhai', [HomeRankController::class, 'postMonPhai'])->name('HomeRankController.postMonPhai');
Route::post('/postMayChu', [HomeRankController::class, 'postMayChu'])->name('HomeRankController.postMayChu');
