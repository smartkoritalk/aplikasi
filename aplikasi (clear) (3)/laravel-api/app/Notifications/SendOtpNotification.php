<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class SendOtpNotification extends Notification
{
    use Queueable;

    public function __construct(
        protected string $otp
    ) {}

    public function via(object $notifiable): array
    {
        return ['mail'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject('Kode OTP Reset Password')
            ->greeting('Halo!')
            ->line('Berikut kode OTP untuk reset password Anda:')
            ->line("OTP: {$this->otp}")
            ->line('OTP berlaku selama 15 menit.')
            ->line('Jangan bagikan kode ini kepada siapa pun.')
            ->salutation('Terima kasih');
    }
}