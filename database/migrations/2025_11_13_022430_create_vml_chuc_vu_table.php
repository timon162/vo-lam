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
        Schema::create('vml_chuc_vu', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->string('ten_chuc_vu');
            $table->string('code_chuc_vu');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('vml_chuc_vu');
    }
};
