<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;
use App\Repositories\Interfaces\AuthInterfaceRepository;
use App\Services\Interfaces\AuthInterfaceService;

class AuthService implements AuthInterfaceService
{
    protected $authRepository;

    public function __construct(AuthInterfaceRepository $authRepository)
    {
        $this->authRepository = $authRepository;
    }

    public function register(array $data): array
    {

        $data['password'] = Hash::make($data['password']);
        $user = $this->authRepository->register($data);
        $token = $user->createToken('token')->plainTextToken;
        if ($data['isChecked'] == 1) {
            $user->remember_token = $token;
            $user->save();
        }
        return [
            'user' => $user,
            'token' => $token,
            'mess' => 'đăng ký thành công'
        ];
    }

    public function login(array $data): array
    {
        $user = $this->authRepository->login($data);

        if (!$user) {
            return [
                'user' => null,
                'token' => null,
                'mess' => 'Sai tài khoản hoặc mật khẩu',
            ];
        } else {
            $token = $user->createToken('token')->plainTextToken;
            if ($data['isChecked'] == 1) {
                $user->remember_token = $token;
                $user->save();
            }
            return [
                'user' => $user,
                'token' => $token,
                'mess' => 'đăng nhập thành công'
            ];
        }
    }
}
