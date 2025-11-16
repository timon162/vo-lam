<?php

namespace App\Services\Interfaces;

interface HomeRankInterfaceService
{
    public function getList(): array;

    public function getBangHoi(): array;

    public function getMonPhai(): array;

    public function postMonPhai($request): array;

    public function postMayChu($request): array;
}
