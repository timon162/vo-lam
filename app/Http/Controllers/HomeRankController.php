<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use App\Http\Resources\HomeResource;
use App\Services\Interfaces\HomeRankInterfaceService;


class HomeRankController extends Controller
{
    protected $homeRankService;

    public function __construct(HomeRankInterfaceService $homeRankService)
    {
        $this->homeRankService = $homeRankService;
    }

    public function index()
    {
        return view('contents.content-home');
    }

    public function getList()
    {
        $homeRankService = $this->homeRankService->getList();

        return response()->json($homeRankService);
    }

    public function getBangHoi()
    {
        $homeRankService = $this->homeRankService->getBangHoi();

        return response()->json($homeRankService);
    }

    public function getMonPhai()
    {
        $homeRankService = $this->homeRankService->getMonPhai();

        return response()->json($homeRankService);
    }

    public function postMonPhai(Request $request)
    {
        $id_mon_phai = $request->input('id_mon_phai');
        $homeRankService = $this->homeRankService->postMonPhai($id_mon_phai);

        return response()->json($homeRankService);
    }

    public function postMayChu(Request $request)
    {

        $homeRankService = $this->homeRankService->postMayChu($request);

        return response()->json($homeRankService);
    }
}
