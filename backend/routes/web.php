<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return ['message' => 'MedLab Maroc API', 'version' => '1.0.0'];
});
