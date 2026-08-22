<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('non_conformities', function (Blueprint $table) {
            $table->id();
            $table->string('ncr_number', 50)->unique();
            $table->foreignId('filed_by')->constrained('users')->cascadeOnDelete();
            $table->enum('severity', ['low', 'medium', 'high', 'critical']);
            $table->enum('category', ['pre_analytical', 'analytical', 'post_analytical', 'equipment', 'documentation', 'other']);
            $table->text('description');
            $table->text('immediate_action')->nullable();
            $table->text('root_cause')->nullable();
            $table->text('corrective_action')->nullable();
            $table->text('preventive_action')->nullable();
            $table->enum('status', ['open', 'investigating', 'action_taken', 'verified', 'closed'])->default('open');
            $table->foreignId('assigned_to')->nullable()->constrained('users')->nullOnDelete();
            $table->date('target_date')->nullable();
            $table->date('closed_date')->nullable();
            $table->foreignId('verified_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
            $table->softDeletes();
            
            $table->index('ncr_number');
            $table->index(['status', 'severity']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('non_conformities');
    }
};
