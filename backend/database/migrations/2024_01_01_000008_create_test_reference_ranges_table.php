<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('test_reference_ranges', function (Blueprint $table) {
            $table->id();
            $table->foreignId('test_id')->constrained()->cascadeOnDelete();
            $table->enum('gender', ['male', 'female', 'both'])->default('both');
            $table->integer('age_min')->default(0);
            $table->integer('age_max')->default(120);
            $table->string('min_value')->nullable();
            $table->string('max_value')->nullable();
            $table->string('unit');
            $table->string('critical_low')->nullable();
            $table->string('critical_high')->nullable();
            $table->text('interpretation_fr')->nullable();
            $table->text('interpretation_ar')->nullable();
            $table->timestamps();
            
            $table->index(['test_id', 'gender', 'age_min', 'age_max']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('test_reference_ranges');
    }
};
