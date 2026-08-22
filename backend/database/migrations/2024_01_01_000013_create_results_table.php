<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('results', function (Blueprint $table) {
            $table->id();
            $table->foreignId('order_item_id')->constrained()->cascadeOnDelete();
            $table->foreignId('sample_id')->constrained()->cascadeOnDelete();
            $table->foreignId('test_id')->constrained()->cascadeOnDelete();
            $table->string('value')->nullable();
            $table->string('unit')->nullable();
            $table->enum('status', ['pending', 'tech_validated', 'bio_validated'])->default('pending');
            $table->boolean('is_abnormal')->default(false);
            $table->boolean('is_critical')->default(false);
            $table->text('comment')->nullable();
            $table->foreignId('tech_id')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('bio_id')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('tech_validated_at')->nullable();
            $table->timestamp('bio_validated_at')->nullable();
            $table->string('previous_value')->nullable();
            $table->decimal('delta_percentage', 5, 2)->nullable();
            $table->boolean('delta_check_flagged')->default(false);
            $table->timestamps();
            $table->softDeletes();
            
            $table->index(['order_item_id', 'status']);
            $table->index(['sample_id', 'test_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('results');
    }
};
