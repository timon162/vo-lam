<?php

namespace App\Repositories\Interfaces;


interface HomeRankInterfaceRepository
{
    public function getList(): array;

    public function getBangHoi(): array;

    public function getMonPhai(): array;

    public function postMonPhai($id_mon_phai): array;

    public function postMayChu($id_may_chu): array;
}
