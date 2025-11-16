<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use DB;

class MonPhaiSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $list = [];

        $row = [
            'id' => '1',
            'ten_mon_phai' => 'Thiên Vương',
            'img_mon_phai' => '//img.zing.vn/products/vltkmax/skin-2022/mainsite/assets/images/data/icon-phai-1.png'
        ];
        array_push($list, $row);

        $row_1 = [
            'id' => '2',
            'ten_mon_phai' => 'Đường Môn',
            'img_mon_phai' => '//img.zing.vn/products/vltkmax/skin-2022/mainsite/assets/images/data/icon-phai-2.png'
        ];
        array_push($list, $row_1);

        $row_2 = [
            'id' => '3',
            'ten_mon_phai' => 'Nga Mi',
            'img_m,on_phai' => '//img.zing.vn/products/vltkmax/skin-2022/mainsite/assets/images/data/icon-phai-3.png'
        ];
        array_push($list, $row_2);

        $row_3 = [
            'id' => '4',
            'ten_mon_phai' => 'Thiên Nhẫn',
            'img_mon_phai' => '//img.zing.vn/products/vltkmax/skin-2022/mainsite/assets/images/data/icon-phai-4.png',
        ];
        array_push($list, $row_3);

        $row_4 = [
            'id' => '5',
            'ten_mon_phai' => 'Võ Đang',
            'img_mon_phai' => '//img.zing.vn/products/vltkmax/skin-2022/mainsite/assets/images/data/icon-phai-5.png',
        ];
        array_push($list, $row_4);

        $row_5 = [
            'id' => '6',
            'ten_mon_phai' => 'Tàng Kiếm',
            'img_mon_phai' => '//img.zing.vn/products/vltkmax/skin-2022/mainsite/assets/images/data/icon-phai-6.png',
        ];
        array_push($list, $row_5);

        $row_6 = [
            'id' => '7',
            'ten_mon_phai' => 'Vạng Hoa',
            'img_mon_phai' => '//img.zing.vn/products/vltkmax/skin-2022/mainsite/assets/images/data/icon-phai-7.png',
        ];
        array_push($list, $row_6);

        $row_7 = [
            'id' => '8',
            'ten_mon_phai' => 'Trường Ca',
            'img_mon_phai' => '//img.zing.vn/products/vltkmax/skin-2022/mainsite/assets/images/data/icon-phai-8.png',
        ];
        array_push($list, $row_7);

        $row_8 = [
            'id' => '9',
            'ten_mon_phai' => 'Cái Bang',
            'img_mon_phai' => '//img.zing.vn/products/vltkmax/skin-2022/mainsite/assets/images/data/icon-phai-9.png',
        ];
        array_push($list, $row_8);

        $row_9 = [
            'id' => '10',
            'ten_mon_phai' => 'Cổ Mộ',

            'img_,mon_phai' => '//img.zing.vn/products/vltkmax/skin-2022/mainsite/assets/images/data/icon-phai-10.png'
        ];
        array_push($list, $row_9);

        $row_10 = [
            'id' => '11',
            'ten_mon_phai' => 'Thiếu Lâm',
            'img_mon_phai' => '//img.zing.vn/products/vltkmax/skin-2022/mainsite/assets/images/data/icon-phai-11.png',
        ];
        array_push($list, $row_10);

        $row_11 = [
            'id' => '12',
            'ten_mon_phai' => 'Ngũ Độc',
            'img_mon_phai' => '//img.zing.vn/products/vltkmax/skin-2022/mainsite/assets/images/data/icon-phai-12.png',
        ];
        array_push($list, $row_11);

        $row_12 = [
            'id' => '13',
            'ten_mon_phai' => 'Dịch Thủy',
            'img_mon_phai' => '//img.zing.vn/products/vltkmax/skin-2022/mainsite/assets/images/data/icon-phai-13.png',
        ];
        array_push($list, $row_12);

        $row_13 = [
            'id' => '14',
            'ten_mon_phai' => 'Bá Đao',

            'img_m,on_phai' => '//img.zing.vn/products/vltkmax/skin-2022/mainsite/assets/images/data/icon-phai-14.png'
        ];
        array_push($list, $row_13);

        $row_14 = [
            'id' => '15',
            'ten_mon_phai' => 'Minh Giáo',
            'img_mon_phai' => '//img.zing.vn/products/vltkmax/skin-2022/mainsite/assets/images/data/icon-phai-15.png',
        ];
        array_push($list, $row_14);

        $row_15 = [
            'id' => '16',
            'ten_mon_phai' => 'Huyền Cơ',
            'img_mon_phai' => '//img.zing.vn/products/vltkmax/skin-2022/mainsite/assets/images/data/icon-phai-16.png',
        ];
        array_push($list, $row_15);

        $row_16 = [
            'id' => '17',
            'ten_mon_phai' => 'Đoàn Thi',
            'img_mon_phai' => '//img.zing.vn/products/vltkmax/skin-2022/mainsite/assets/images/data/icon-phai-17.png',
        ];
        array_push($list, $row_16);

        $row_17 = [
            'id' => '18',
            'ten_mon_phai' => 'Thần Uy',
            'img_mon_phai' => '//img.zing.vn/products/vltkmax/skin-2022/mainsite/assets/images/data/icon-phai-18.png',
        ];
        array_push($list, $row_17);

        DB::table('vml_mon_phai')->insert($list);
    }
}
