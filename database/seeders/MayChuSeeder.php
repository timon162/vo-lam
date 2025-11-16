<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use DB;

class MayChuSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $list = [];

        $row = [
            'id' => '1',
            'ten_may_chu' => 'S1 - Thái Sơn',
        ];
        array_push($list, $row);

        $row_1 = [
            'id' => '2',
            'ten_may_chu' => 'S2 - Long Giang',
        ];
        array_push($list, $row_1);

        $row_2 = [
            'id' => '3',
            'ten_may_chu' => 'S3 - Minh Giang',
        ];
        array_push($list, $row_2);

        $row_3 = [
            'id' => '4',
            'ten_may_chu' => 'S4 - Minh Long',
        ];
        array_push($list, $row_3);

        DB::table('vml_may_chu')->insert($list);
    }
}
