<?php

namespace App\Services;

use App\Repositories\Interfaces\HomeRankInterfaceRepository;
use App\Services\Interfaces\HomeRankInterfaceService;

class HomeRankService implements HomeRankInterfaceService
{

    protected $HomeRankRepository;

    public function __construct(HomeRankInterfaceRepository $HomeRankRepository)
    {
        $this->HomeRankRepository = $HomeRankRepository;
    }


    public function getList(): array
    {
        return $this->HomeRankRepository->getList();
    }

    public function getBangHoi(): array
    {
        return $this->HomeRankRepository->getBangHoi();
    }

    public function getMonPhai(): array
    {
        return $this->HomeRankRepository->getMonPhai();
    }

    public function postMonPhai($request): array
    {
        $id_mon_phai = $request->input('id_mon_phai');
        return $this->HomeRankRepository->postMonPhai($id_mon_phai);
    }

    public function postMayChu($request): array
    {
        $id_may_chu = $request->input('id_may_chu');
        return $this->HomeRankRepository->postMayChu($id_may_chu);
    }
}
