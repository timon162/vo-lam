<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use DB;




class UserGameSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $mayChuIds = DB::table('vml_may_chu')->pluck('id')->toArray();
        $monPhaiIds = DB::table('vml_mon_phai')->pluck('id')->toArray();
        $bangHoiIds = DB::table('vml_bang_hoi')->pluck('id')->toArray();
        $chuVuIds = DB::table('vml_chuc_vu')->pluck('id')->toArray();
        $list = [];
        $faker = \Faker\Factory::create();
        for ($i = 0; $i < 50; $i++) {
            $cap =  $faker->numberBetween(20, 300);
            $row = [
                'ten' => $faker->name,
                'id_may_chu' => $faker->randomElement($mayChuIds),
                'id_mon_phai' => $faker->randomElement($monPhaiIds),
                'id_bang_hoi' => $faker->randomElement($bangHoiIds),
                'id_chuc_vu' => $faker->randomElement($chuVuIds),
                'cap' => $cap,
                'binh_giap' => $cap * 37,
                'created_at' => now(),
                'updated_at' => now(),
            ];
            array_push($list, $row);
        }
        DB::table('vml_user_game')->insert($list);
    }
}
