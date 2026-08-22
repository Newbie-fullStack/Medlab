<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('patients', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->enum('insurance_type', ['none', 'cnops', 'cnss', 'cmim', 'rma', 'saham', 'axa', 'atlanta', 'wafa', 'other'])->default('none');
            $table->string('insurance_number')->nullable();
            $table->string('insurance_card_path')->nullable();
            $table->decimal('insurance_coverage_percentage', 5, 2)->default(0);
            $table->text('medical_history')->nullable();
            $table->text('allergies')->nullable();
            $table->text('current_medications')->nullable();
            $table->string('emergency_contact_name')->nullable();
            $table->string('emergency_contact_phone', 20)->nullable();
            $table->boolean('sms_notifications')->default(true);
            $table->boolean('whatsapp_notifications')->default(true);
            $table->boolean('email_notifications')->default(true);
            $table->timestamps();
            $table->softDeletes();
            
            $table->index('insurance_number');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('patients');
    }
};
