<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('staff', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->enum('department', ['reception', 'laboratory', 'nursing', 'administration', 'quality']);
            $table->string('employee_id', 50)->unique();
            $table->enum('shift', ['morning', 'afternoon', 'night', 'rotating'])->default('morning');
            $table->date('hire_date');
            $table->string('qualification')->nullable();
            $table->timestamps();
            $table->softDeletes();
            
            $table->index('employee_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('staff');
    }
};
