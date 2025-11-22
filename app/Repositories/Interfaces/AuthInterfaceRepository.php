<?php

namespace App\Repositories\Interfaces;

use App\Models\UserLoginModel;


interface AuthInterfaceRepository
{
    public function register(array $data): UserLoginModel;

    public function login(array $data): ?UserLoginModel;
}
