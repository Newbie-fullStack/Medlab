<?php

namespace App\Services;

use App\Models\Result;
use App\Models\Invoice;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\View;

class PDFService
{
    public function generateResultPDF(Result $result): string
    {
        $result->load(['test', 'orderItem.order.patient.user', 'technician', 'biologist']);
        
        $html = view('pdf.result', [
            'result' => $result,
            'patient' => $result->orderItem->order->patient,
            'test' => $result->test,
            'date' => now()->format('d/m/Y'),
        ])->render();
        
        // Using dompdf or similar library
        $pdf = \DomPDF::loadHTML($html);
        $filename = 'result_' . $result->id . '_' . time() . '.pdf';
        $path = 'results/' . $filename;
        Storage::put($path, $pdf->output());
        
        return Storage::url($path);
    }
    
    public function generateInvoicePDF(Invoice $invoice): string
    {
        $invoice->load(['order.patient.user', 'order.items.test']);
        
        $html = view('pdf.invoice', [
            'invoice' => $invoice,
            'patient' => $invoice->order->patient,
            'items' => $invoice->order->items,
            'date' => now()->format('d/m/Y'),
        ])->render();
        
        $pdf = \DomPDF::loadHTML($html);
        $filename = 'invoice_' . $invoice->id . '_' . time() . '.pdf';
        $path = 'invoices/' . $filename;
        Storage::put($path, $pdf->output());
        
        return Storage::url($path);
    }
}
