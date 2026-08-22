<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote')->hourly();

Schedule::command('appointments:send-reminders')->everyMinute();
Schedule::command('results:check-critical-values')->everyFiveMinutes();
Schedule::command('ai:detect-anomalies')->daily();
Schedule::command('equipment:check-calibration')->daily();
