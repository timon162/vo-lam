<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Http\Requests\RegisterRequest;
use App\Http\Resources\RegisterResource;
use App\Http\Requests\LoginRequest;
use App\Http\Resources\LoginResource;
use App\Services\Interfaces\AuthInterfaceService;

class AuthController extends Controller
{

    protected $authServiceInterface;

    public function __construct(AuthInterfaceService $authServiceInterface)
    {
        $this->authServiceInterface = $authServiceInterface;
    }

    public function loginView()
    {
        return view('login');
    }

    public function registerView()
    {
        return view('register');
    }

    public function registerPostData(RegisterRequest $request)
    {
        $authServiceInterface = $this->authServiceInterface->register($request->validated());
        return new RegisterResource($authServiceInterface);
    }

    public function loginPostData(LoginRequest $request)
    {
        $authServiceInterface = $this->authServiceInterface->login($request->validated());
        return new LoginResource($authServiceInterface);
    }
}
