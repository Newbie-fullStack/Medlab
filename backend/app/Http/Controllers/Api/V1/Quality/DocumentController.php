<?php

namespace App\Http\Controllers\Api\V1\Quality;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class DocumentController extends Controller
{
    public function index(\Illuminate\Http\Request $r)
    {
        $docs = \App\Models\Document::orderByDesc('created_at')->paginate($r->integer('per_page', 20));
        return response()->json(['success' => true, 'data' => $docs]);
    }

    public function store(\Illuminate\Http\Request $r)
    {
        $data = $r->validate([
            'title'    => 'required|string',
            'type'     => 'required|in:procedure,policy,form,sop',
            'version'  => 'required|string',
            'content'  => 'nullable|string',
        ]);
        $doc = \App\Models\Document::create(array_merge($data, ['created_by' => $r->user()->id]));
        return response()->json(['success' => true, 'data' => $doc], 201);
    }

    public function show($id)
    {
        return response()->json(['success' => true, 'data' => \App\Models\Document::findOrFail($id)]);
    }

    public function update(\Illuminate\Http\Request $r, $id)
    {
        $doc = \App\Models\Document::findOrFail($id);
        $doc->update($r->only(['title', 'version', 'content', 'status']));
        return response()->json(['success' => true, 'data' => $doc]);
    }

    public function destroy($id)
    {
        \App\Models\Document::findOrFail($id)->delete();
        return response()->json(['success' => true, 'message' => 'Document supprimé']);
    }

    public function acknowledge(\Illuminate\Http\Request $r, $id)
    {
        $doc = \App\Models\Document::findOrFail($id);
        // Store acknowledgement (simple log for now)
        \App\Models\AuditLog::create([
            'user_id'     => $r->user()->id,
            'action'      => 'document_acknowledged',
            'auditable_type' => 'document',
            'auditable_id'   => $doc->id,
        ]);
        return response()->json(['success' => true, 'message' => 'Document acknowledged']);
    }
}
