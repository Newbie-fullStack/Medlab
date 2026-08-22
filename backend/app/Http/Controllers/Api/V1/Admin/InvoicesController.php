<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Models\Invoice;
use Illuminate\Http\Request;

class InvoicesController extends Controller
{
    public function index(Request $request)
    {
        $query = Invoice::with(['order.patient.user']);
        
        if ($request->search) {
            $query->whereHas('order.patient.user', fn($q) => 
                $q->where('name', 'like', "%{$request->search}%")
            );
        }
        
        if ($request->status) {
            $query->where('status', $request->status);
        }
        
        $invoices = $query->orderByDesc('created_at')->paginate($request->per_page ?? 20);
        
        return response()->json(['success' => true, 'data' => $invoices]);
    }
    
    public function pdf($id)
    {
        $invoice = Invoice::with(['order.patient.user', 'order.items.test'])->findOrFail($id);
        $pdfService = app(\App\Services\PDFService::class);
        $url = $pdfService->generateInvoicePDF($invoice);
        return response()->json(['success' => true, 'data' => ['url' => $url]]);
    }
}
