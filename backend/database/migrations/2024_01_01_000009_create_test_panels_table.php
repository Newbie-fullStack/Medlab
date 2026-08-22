<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('test_panels', function (Blueprint $table) {
            $table->id();
            $table->string('code', 50)->unique();
            $table->string('name_fr');
            $table->string('name_ar');
            $table->string('name_en')->nullable();
            $table->text('description_fr')->nullable();
            $table->text('description_ar')->nullable();
            $table->decimal('price', 10, 2);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
            $table->softDeletes();
            
            $table->index('code');
        });

        Schema::create('test_panel_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('panel_id')->constrained('test_panels')->cascadeOnDelete();
            $table->foreignId('test_id')->constrained('tests')->cascadeOnDelete();
            $table->timestamps();
            
            $table->unique(['panel_id', 'test_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('test_panel_items');
        Schema::dropIfExists('test_panels');
    }
};
