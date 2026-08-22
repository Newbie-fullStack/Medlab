<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('family_members', function (Blueprint $table) {
            $table->id();
            $table->foreignId('patient_id')->constrained()->cascadeOnDelete();
            $table->string('name');
            $table->string('cin', 20)->unique();
            $table->date('dob');
            $table->enum('gender', ['male', 'female']);
            $table->enum('relationship', ['spouse', 'child', 'parent', 'sibling', 'other']);
            $table->string('phone', 20)->nullable();
            $table->timestamps();
            $table->softDeletes();
            
            $table->index('cin');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('family_members');
    }
};
