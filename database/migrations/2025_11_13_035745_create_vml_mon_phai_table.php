<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('vml_mon_phai', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->string('ten_mon_phai');
            $table->string('img_mon_phai');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('vml_mon_phai');
    }
};
