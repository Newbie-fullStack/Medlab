<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('qc_entries', function (Blueprint $table) {
            $table->id();
            $table->foreignId('equipment_id')->constrained()->cascadeOnDelete();
            $table->string('analyte');
            $table->enum('level', ['level_1', 'level_2', 'level_3']);
            $table->decimal('value', 10, 4);
            $table->decimal('mean', 10, 4);
            $table->decimal('sd', 10, 4);
            $table->boolean('is_in_control')->default(true);
            $table->string('rule_violation')->nullable();
            $table->date('date');
            $table->foreignId('entered_by')->constrained('users')->cascadeOnDelete();
            $table->text('notes')->nullable();
            $table->timestamps();
            
            $table->index(['equipment_id', 'analyte', 'date']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('qc_entries');
    }
};
