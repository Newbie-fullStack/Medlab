<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('result_reports', function (Blueprint $table) {
            $table->id();
            $table->foreignId('order_id')->constrained()->cascadeOnDelete();
            $table->string('pdf_path');
            $table->string('qr_token', 100)->unique();
            $table->string('share_token', 100)->unique()->nullable();
            $table->timestamp('share_expires_at')->nullable();
            $table->enum('language', ['fr', 'ar', 'en'])->default('fr');
            $table->foreignId('signed_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('signed_at')->nullable();
            $table->integer('download_count')->default(0);
            $table->timestamp('last_downloaded_at')->nullable();
            $table->timestamps();
            $table->softDeletes();
            
            $table->index('qr_token');
            $table->index('share_token');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('result_reports');
    }
};
