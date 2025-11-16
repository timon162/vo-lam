<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        $this->app->bind(
            \App\Services\Interfaces\HomeRankInterfaceService::class,
            \App\Services\HomeRankService::class
        );
        $this->app->bind(
            \App\Repositories\Interfaces\HomeRankInterfaceRepository::class,
            \App\Repositories\HomeRankRepository::class
        );
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        //
    }
}
