<?php

namespace App\Http\Controllers;

use App\Models\Message;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class WebhookController extends Controller
{
    public function handleWhatsApp(Request $request)
    {
        $payload = $request->all();
        Log::info('WhatsApp Webhook:', $payload);

        // Standardize extraction of webhook data (depending on provider e.g. Twilio)
        $phone = $request->input('From') ?? $request->input('phone');
        $text = $request->input('Body') ?? $request->input('message');
        $messageId = $request->input('MessageSid') ?? $request->input('id');

        if (!$phone || !$text) {
            return response()->json(['status' => 'ignored']);
        }

        // Clean phone number (remove whatsapp: prefix or +)
        $phone = str_replace('whatsapp:', '', $phone);
        // Sometimes phone numbers come with + or without, ensure formatting matches your DB
        
        $user = User::where('phone', $phone)->first();

        if ($user) {
            Message::create([
                'user_id' => $user->id,
                'sender' => 'user',
                'message' => $text,
                'wa_message_id' => $messageId,
            ]);
        } else {
            Log::warning("Received WhatsApp message from unmapped number: $phone");
        }

        return response()->json(['status' => 'success']);
    }
}
