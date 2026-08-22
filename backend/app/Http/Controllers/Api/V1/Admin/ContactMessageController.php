<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class ContactMessageController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:20',
            'subject' => 'nullable|string|max:255',
            'message' => 'required|string',
        ]);

        $contactMessage = ContactMessage::create($data);

        return response()->json([
            'success' => true,
            'message' => 'Message envoyé avec succès',
            'data' => $contactMessage,
        ], 201);
    }

    public function index(Request $request): JsonResponse
    {
        $query = ContactMessage::query()->with('replier');

        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%")
                    ->orWhere('subject', 'like', "%{$search}%");
            });
        }

        $messages = $query->orderByRaw("FIELD(status, 'new', 'read', 'replied', 'archived')")
            ->orderByDesc('created_at')
            ->paginate($request->per_page ?? 15);

        return response()->json([
            'success' => true,
            'data' => $messages,
        ]);
    }

    public function show(ContactMessage $contactMessage): JsonResponse
    {
        $contactMessage->load('replier');

        if ($contactMessage->status === 'new') {
            $contactMessage->update(['status' => 'read']);
        }

        return response()->json([
            'success' => true,
            'data' => $contactMessage,
        ]);
    }

    public function update(Request $request, ContactMessage $contactMessage): JsonResponse
    {
        $data = $request->validate([
            'status' => 'sometimes|in:new,read,replied,archived',
            'notes' => 'sometimes|string|nullable',
        ]);

        if ($request->has('status') && $request->status === 'replied' && $contactMessage->status !== 'replied') {
            $data['replied_by'] = $request->user()->id;
            $data['replied_at'] = now();
        }

        $contactMessage->update($data);

        return response()->json([
            'success' => true,
            'message' => 'Message mis à jour avec succès',
            'data' => $contactMessage,
        ]);
    }

    public function destroy(ContactMessage $contactMessage): JsonResponse
    {
        $contactMessage->delete();

        return response()->json([
            'success' => true,
            'message' => 'Message supprimé avec succès',
        ]);
    }

    public function stats(): JsonResponse
    {
        $stats = [
            'new' => ContactMessage::where('status', 'new')->count(),
            'read' => ContactMessage::where('status', 'read')->count(),
            'replied' => ContactMessage::where('status', 'replied')->count(),
            'archived' => ContactMessage::where('status', 'archived')->count(),
            'total' => ContactMessage::count(),
        ];

        return response()->json([
            'success' => true,
            'data' => $stats,
        ]);
    }
}
