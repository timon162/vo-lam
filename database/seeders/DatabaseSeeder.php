<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Database\Seeders\BangHoiSeeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        $this->call([BangHoiSeeder::class]);
        $this->call([MayChuSeeder::class]);
        $this->call([MonPhaiSeeder::class]);
        $this->call([ChucVuSeeder::class]);
        $this->call([UserGameSeeder::class]);
    }
}
