<?php

namespace App\Http\Controllers\Api\V1\Patient;

use App\Http\Controllers\Controller;
use App\Models\Invoice;
use Illuminate\Http\Request;

class InvoiceController extends Controller
{
    public function index(Request $request)
    {
        $patient  = $request->user()->patient;
        $invoices = Invoice::where('patient_id', $patient->id)
            ->with('order')
            ->orderByDesc('created_at')
            ->paginate($request->integer('per_page', 10));

        return response()->json(['success' => true, 'data' => $invoices]);
    }

    public function show(Request $request, $id)
    {
        $patient = $request->user()->patient;
        $invoice = Invoice::where('patient_id', $patient->id)
            ->with(['order.items.test'])
            ->findOrFail($id);

        return response()->json(['success' => true, 'data' => $invoice]);
    }

    public function downloadPdf(Request $request, $id)
    {
        return response()->json(['success' => false, 'message' => 'PDF generation not yet implemented'], 501);
    }

    public function processPayment(Request $request)
    {
        $data = $request->validate([
            'invoice_id'     => 'required|exists:invoices,id',
            'payment_method' => 'required|in:cash,card,cmi,bank_transfer',
            'amount'         => 'required|numeric|min:0',
        ]);

        $patient = $request->user()->patient;
        $invoice = Invoice::where('patient_id', $patient->id)
            ->whereIn('payment_status', ['pending', 'partial'])
            ->findOrFail($data['invoice_id']);

        $newPaid = $invoice->paid_amount + $data['amount'];
        $payStatus = $newPaid >= $invoice->amount ? 'paid' : 'partial';

        $invoice->update([
            'paid_amount'    => $newPaid,
            'payment_method' => $data['payment_method'],
            'payment_status' => $payStatus,
            'paid_at'        => $payStatus === 'paid' ? now() : $invoice->paid_at,
        ]);

        return response()->json(['success' => true, 'data' => $invoice]);
    }
}
