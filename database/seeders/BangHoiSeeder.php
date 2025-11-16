<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use DB;

class BangHoiSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $list = [];
        $faker = \Faker\Factory::create();
        for ($i = 1; $i <= 20; $i++) {
            $row = [
                'id' => $i,
                'ten_bang_hoi' => $faker->name(),
            ];
            array_push($list, $row);
        }
        DB::table('vml_bang_hoi')->insert($list);
    }
}
