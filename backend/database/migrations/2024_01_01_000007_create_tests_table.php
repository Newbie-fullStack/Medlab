<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tests', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')->constrained('test_categories')->cascadeOnDelete();
            $table->string('code', 50)->unique();
            $table->string('name_fr');
            $table->string('name_ar');
            $table->string('name_en')->nullable();
            $table->text('description_fr')->nullable();
            $table->text('description_ar')->nullable();
            $table->text('description_en')->nullable();
            $table->text('preparation_fr')->nullable();
            $table->text('preparation_ar')->nullable();
            $table->text('preparation_en')->nullable();
            $table->decimal('price', 10, 2);
            $table->integer('turnaround_hours')->default(24);
            $table->string('sample_type')->nullable();
            $table->string('sample_volume')->nullable();
            $table->string('container_type')->nullable();
            $table->boolean('requires_fasting')->default(false);
            $table->boolean('is_active')->default(true);
            $table->boolean('is_urgent_available')->default(false);
            $table->decimal('urgent_price', 10, 2)->nullable();
            $table->integer('urgent_turnaround_hours')->nullable();
            $table->timestamps();
            $table->softDeletes();
            
            $table->index('code');
            $table->index('category_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tests');
    }
};
