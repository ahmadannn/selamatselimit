<?php

namespace App\Http\Controllers;

use App\Models\Message;
use App\Http\Requests\StoreMessageRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class MessageController extends Controller
{
    public function index($userId)
    {
        // For security, only the user or an admin should be able to view these messages.
        // Assuming simple user isolation here.
        if (Auth::id() != $userId) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $messages = Message::where('user_id', $userId)->orderBy('created_at', 'asc')->get();
        return response()->json($messages);
    }

    public function store(StoreMessageRequest $request)
    {
        $message = Message::create([
            'user_id' => Auth::id(),
            'sender' => 'user',
            'message' => $request->message,
        ]);

        return response()->json($message, 201);
    }
}
