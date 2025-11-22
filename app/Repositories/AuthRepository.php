<?php

namespace App\Repositories;

use App\Models\User;
use App\Models\UserLoginModel;
use Illuminate\Support\Facades\Hash;
use App\Repositories\Interfaces\AuthInterfaceRepository;

class AuthRepository implements AuthInterfaceRepository
{
    public function register(array $data): UserLoginModel
    {
        return UserLoginModel::create($data);
    }

    public function login(array $data): ?UserLoginModel
    {
        $user = UserLoginModel::where('email', $data['email'])->first();

        if (!$user || !Hash::check($data['password'], $user->password)) {
            return null;
        }

        return $user;
    }
}
