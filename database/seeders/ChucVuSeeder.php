<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use DB;

class ChucVuSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $list = [];

        $row = [
            'id' => '1',
            'ten_chuc_vu' => 'Bang Chủ',
            'code_chuc_vu' => 'BC',
        ];
        array_push($list, $row);

        $row_1 = [
            'id' => '2',
            'ten_chuc_vu' => 'Thành Viên',
            'code_chuc_vu' => 'TV',
        ];
        array_push($list, $row_1);

        $row_2 = [
            'id' => '3',
            'ten_chuc_vu' => 'Chưa Vào Bang',
            'code_chuc_vu' => 'null',
        ];
        array_push($list, $row_2);

        DB::table('vml_chuc_vu')->insert($list);
    }
}
