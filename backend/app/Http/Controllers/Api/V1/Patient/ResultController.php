<?php

namespace App\Http\Controllers\Api\V1\Patient;

use App\Http\Controllers\Controller;
use App\Models\Result;
use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ResultController extends Controller
{
    public function index(Request $request)
    {
        $patient = $request->user()->patient;

        $orderIds = Order::where('patient_id', $patient->id)->pluck('id');

        $results = Result::whereHas('orderItem', fn($q) => $q->whereIn('order_id', $orderIds))
            ->with(['test', 'orderItem.order'])
            ->where('status', 'bio_validated')
            ->orderByDesc('created_at')
            ->paginate($request->integer('per_page', 10));

        return response()->json(['success' => true, 'data' => $results]);
    }

    public function show(Request $request, $id)
    {
        $patient  = $request->user()->patient;
        $orderIds = Order::where('patient_id', $patient->id)->pluck('id');

        $result = Result::whereHas('orderItem', fn($q) => $q->whereIn('order_id', $orderIds))
            ->with(['test.referenceRanges', 'orderItem.order', 'technician', 'biologist'])
            ->findOrFail($id);

        return response()->json(['success' => true, 'data' => $result]);
    }

    public function downloadPdf(Request $request, $id)
    {
        $patient  = $request->user()->patient;
        $orderIds = Order::where('patient_id', $patient->id)->pluck('id');

        $result = Result::whereHas('orderItem', fn($q) => $q->whereIn('order_id', $orderIds))
            ->with(['test', 'orderItem.order'])
            ->findOrFail($id);

        try {
            $pdfService = app(\App\Services\PDFService::class);
            $pdfUrl = $pdfService->generateResultPDF($result);

            return response()->json([
                'success' => true,
                'data'    => ['url' => $pdfUrl],
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Erreur de génération PDF: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function generateShareLink(Request $request, $id)
    {
        $patient  = $request->user()->patient;
        $orderIds = Order::where('patient_id', $patient->id)->pluck('id');

        $result = Result::whereHas('orderItem', fn($q) => $q->whereIn('order_id', $orderIds))
            ->findOrFail($id);

        $token = Str::random(40);
        $result->update(['share_token' => $token]);

        return response()->json([
            'success' => true,
            'data'    => ['url' => url("/api/v1/shared-results/$token")],
        ]);
    }

    public function trends(Request $request, $id)
    {
        $patient  = $request->user()->patient;
        $orderIds = Order::where('patient_id', $patient->id)->pluck('id');

        $result = Result::whereHas('orderItem', fn($q) => $q->whereIn('order_id', $orderIds))
            ->with('test')
            ->findOrFail($id);

        $history = Result::whereHas('orderItem', fn($q) => $q->whereIn('order_id', $orderIds))
            ->where('test_id', $result->test_id)
            ->where('status', 'bio_validated')
            ->orderBy('created_at')
            ->select(['value', 'created_at', 'is_abnormal'])
            ->get();

        return response()->json(['success' => true, 'data' => $history]);
    }

    public function viewShared(Request $request, $token)
    {
        $result = Result::where('share_token', $token)
            ->with(['test.referenceRanges'])
            ->firstOrFail();

        return response()->json(['success' => true, 'data' => $result]);
    }
}
