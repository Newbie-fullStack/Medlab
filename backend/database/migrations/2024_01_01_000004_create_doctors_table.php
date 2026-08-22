<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('doctors', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('inpe_number', 50)->unique();
            $table->string('specialty');
            $table->string('clinic_name')->nullable();
            $table->text('clinic_address')->nullable();
            $table->string('clinic_phone', 20)->nullable();
            $table->boolean('is_verified')->default(false);
            $table->timestamp('verified_at')->nullable();
            $table->string('verification_document')->nullable();
            $table->timestamps();
            $table->softDeletes();
            
            $table->index('inpe_number');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('doctors');
    }
};
