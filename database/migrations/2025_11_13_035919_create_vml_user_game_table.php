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
        Schema::create('vml_user_game', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->string('ten');
            $table->bigInteger('id_may_chu')->unsigned();
            $table->bigInteger('id_mon_phai')->unsigned();
            $table->integer('cap');
            $table->decimal('binh_giap', total: 16, places: 2);
            $table->bigInteger('id_bang_hoi')->unsigned();
            $table->bigInteger('id_chuc_vu')->unsigned();

            $table->timestamps();

            // khóa ngoại

            $table->foreign('id_may_chu')->references('id')->on('vml_may_chu');
            $table->foreign('id_mon_phai')->references('id')->on('vml_mon_phai');
            $table->foreign('id_bang_hoi')->references('id')->on('vml_bang_hoi');
            $table->foreign('id_chuc_vu')->references('id')->on('vml_chuc_vu');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('vml_user_game');
    }
};
