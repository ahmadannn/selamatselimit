<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json([
        'message' => 'Photographer Booking API is running!',
        'status' => 'success'
    ]);
});
