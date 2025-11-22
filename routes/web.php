<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\HomeRankController;
use App\Http\Controllers\AuthController;

// Route::get('/login', function () {
//     return view('login');
// })->name('auth_controller.login');
// Route::get('/register', function () {
//     return view('register');
// })->name('auth_controller.register');
Route::get('/login', [AuthController::class, 'loginView'])->name('AuthController.loginView');
Route::get('/register', [AuthController::class, 'registerView'])->name('AuthController.registerView');
Route::post('/postregister', [AuthController::class, 'registerPostData'])->name('AuthController.registerPostData');
Route::post('/postlogin', [AuthController::class, 'loginPostData'])->name('AuthController.loginPostData');

Route::get('/', [HomeRankController::class, 'index'])->name('HomeRankController.index');
Route::get('/getList', [HomeRankController::class, 'getList'])->name('HomeRankController.getList');
Route::get('/getBangHoi', [HomeRankController::class, 'getBangHoi'])->name('HomeRankController.getBangHoi');
Route::get('/getMonPhai', [HomeRankController::class, 'getMonPhai'])->name('HomeRankController.getMonPhai');
Route::post('/postMonPhai', [HomeRankController::class, 'postMonPhai'])->name('HomeRankController.postMonPhai');
Route::post('/postMayChu', [HomeRankController::class, 'postMayChu'])->name('HomeRankController.postMayChu');
