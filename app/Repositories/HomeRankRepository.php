<?php

namespace App\Repositories;

use App\Models\User;
use App\Models\HomRankModel;
use Illuminate\Support\Facades\DB;
use App\Repositories\Interfaces\HomeRankInterfaceRepository;

class HomeRankRepository implements HomeRankInterfaceRepository
{
    public function getList(): array
    {
        // $users = HomRankModel::all();
        $users = DB::table('vml_user_game')
            ->join('vml_may_chu', 'vml_user_game.id_may_chu', '=', 'vml_may_chu.id')
            ->join('vml_mon_phai', 'vml_user_game.id_mon_phai', '=', 'vml_mon_phai.id')
            ->get();
        return  $users->toArray();
    }

    public function getBangHoi(): array
    {
        $result = DB::table('vml_user_game')
            ->join('vml_bang_hoi', 'vml_user_game.id_bang_hoi', '=', 'vml_bang_hoi.id')
            ->join('vml_chuc_vu', 'vml_user_game.id_chuc_vu', '=', 'vml_chuc_vu.id')
            ->join('vml_may_chu', 'vml_user_game.id_may_chu', '=', 'vml_may_chu.id')
            ->select(
                'ten_bang_hoi',
                'ten',
                'ten_may_chu',
                DB::raw('SUM(vml_user_game.binh_giap) AS tong_binh_giap')
            )
            ->where('id_chuc_vu', 1)
            ->groupBy('ten_bang_hoi', 'ten', 'ten_may_chu')
            ->get();
        return  $result->toArray();
    }

    public function getMonPhai(): array
    {
        $result = DB::table('vml_user_game')
            ->join('vml_mon_phai', 'vml_user_game.id_mon_phai', '=', 'vml_mon_phai.id')
            ->join('vml_may_chu', 'vml_user_game.id_may_chu', '=', 'vml_may_chu.id')
            ->select(
                'img_mon_phai',
                'ten',
                'cap',
                'binh_giap',
                'ten_may_chu',
            )
            ->where('id_mon_phai', 4)
            ->get();
        return  $result->toArray();
    }

    public function postMonPhai($id_mon_phai): array
    {
        $result = DB::table('vml_user_game')
            ->join('vml_mon_phai', 'vml_user_game.id_mon_phai', '=', 'vml_mon_phai.id')
            ->join('vml_may_chu', 'vml_user_game.id_may_chu', '=', 'vml_may_chu.id')
            ->select(
                'img_mon_phai',
                'ten',
                'cap',
                'binh_giap',
                'ten_may_chu',
            )
            ->where('id_mon_phai', $id_mon_phai)
            ->get();
        return  $result->toArray();
    }

    public function postMayChu($id_may_chu): array
    {
        $result = DB::table('vml_user_game')
            ->join('vml_mon_phai', 'vml_user_game.id_mon_phai', '=', 'vml_mon_phai.id')
            ->join('vml_may_chu', 'vml_user_game.id_may_chu', '=', 'vml_may_chu.id')
            ->select(
                'img_mon_phai',
                'ten',
                'cap',
                'binh_giap',
                'ten_may_chu',
            )
            ->where('id_may_chu', $id_may_chu)
            ->get();
        return  $result->toArray();
    }
}
