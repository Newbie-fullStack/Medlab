<?php

namespace App\Http\Controllers\Api\V1\Doctor;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class MessageController extends Controller
{
    public function index(Request $request)
    {
        return response()->json(['success' => true, 'data' => [], 'message' => 'Messaging module coming soon']);
    }

    public function store(Request $request)
    {
        $request->validate(['recipient_id' => 'required|exists:users,id', 'body' => 'required|string']);
        return response()->json(['success' => true, 'message' => 'Message sent'], 201);
    }
}
