<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\BookingController;
use App\Http\Controllers\MessageController;
use App\Http\Controllers\WebhookController;

// Auth Routes (Google Socialite)
Route::get('/auth/google', [AuthController::class, 'redirectToGoogle']);
Route::get('/auth/google/callback', [AuthController::class, 'handleGoogleCallback']);

// Webhook Routes
Route::post('/webhook/whatsapp', [WebhookController::class, 'handleWhatsApp']);

// Protected Routes
Route::middleware('auth:sanctum')->group(function () {
    // User Info
    Route::get('/user', [AuthController::class, 'user']);

    // Booking Routes
    Route::get('/bookings', [BookingController::class, 'index']);
    Route::post('/booking', [BookingController::class, 'store']);
    Route::get('/booking/{id}', [BookingController::class, 'show']);

    // Message Routes
    Route::post('/message/send', [MessageController::class, 'store']);
    Route::get('/messages/{user_id}', [MessageController::class, 'index']);
});
