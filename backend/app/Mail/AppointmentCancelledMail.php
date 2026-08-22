<?php

namespace App\Mail;

use App\Models\Appointment;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class AppointmentCancelledMail extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public readonly Appointment $appointment,
        public readonly ?string $reason = null
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(subject: '❌ Rendez-vous annulé — MEDLAB');
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.appointment-cancelled',
            with: [
                'appointment' => $this->appointment,
                'reason'      => $this->reason,
            ],
        );
    }
}
