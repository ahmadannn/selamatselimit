<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use App\Http\Requests\StoreBookingRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class BookingController extends Controller
{
    public function index(Request $request)
    {
        $bookings = Booking::where('user_id', $request->user()->id)->get();
        return response()->json($bookings);
    }

    public function store(StoreBookingRequest $request)
    {
        // Prevent double booking
        $exists = Booking::where('date', $request->date)
                         ->where('time', $request->time)
                         ->where('status', '!=', 'Dibatalkan')
                         ->exists();

        if ($exists) {
            return response()->json(['message' => 'The selected date and time is already booked.'], 422);
        }

        $booking = Booking::create([
            'user_id' => $request->user()->id,
            'date' => $request->date,
            'time' => $request->time,
            'location' => $request->location,
            'package' => $request->package,
            'status' => 'Menunggu',
        ]);

        return response()->json($booking, 201);
    }

    public function show($id)
    {
        $booking = Booking::where('user_id', Auth::id())->findOrFail($id);
        return response()->json($booking);
    }
}
