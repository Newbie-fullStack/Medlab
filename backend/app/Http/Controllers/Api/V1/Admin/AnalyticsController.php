<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Appointment;
use App\Models\Invoice;
use App\Models\Test;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AnalyticsController extends Controller
{
    public function kpis(Request $request)
    {
        $period = $request->integer('days', 30);
        $since  = now()->subDays($period);

        $data = [
            'total_patients'      => User::role('patient')->count(),
            'new_patients'        => User::role('patient')->where('created_at', '>=', $since)->count(),
            'total_appointments'  => Appointment::count(),
            'pending_appointments'=> Appointment::where('status', 'scheduled')->count(),
            'total_revenue'       => Invoice::where('payment_status', 'paid')->sum('amount'),
            'revenue_period'      => Invoice::where('payment_status', 'paid')->where('created_at', '>=', $since)->sum('amount'),
            'total_tests'         => Test::where('is_active', true)->count(),
            'active_users'        => User::where('updated_at', '>=', $since)->count(),
        ];

        return response()->json(['success' => true, 'data' => $data]);
    }

    public function volume(Request $request)
    {
        $days = $request->integer('days', 30);

        $volume = Appointment::select(
                DB::raw('DATE(created_at) as date'),
                DB::raw('COUNT(*) as count')
            )
            ->where('created_at', '>=', now()->subDays($days))
            ->groupBy('date')
            ->orderBy('date')
            ->get();

        return response()->json(['success' => true, 'data' => $volume]);
    }

    public function revenue(Request $request)
    {
        $days = $request->integer('days', 30);

        $revenue = Invoice::select(
                DB::raw('DATE(created_at) as date'),
                DB::raw('SUM(amount) as total'),
                DB::raw('COUNT(*) as count')
            )
            ->where('payment_status', 'paid')
            ->where('created_at', '>=', now()->subDays($days))
            ->groupBy('date')
            ->orderBy('date')
            ->get();

        return response()->json(['success' => true, 'data' => $revenue]);
    }

    public function turnaroundTime(Request $request)
    {
        return response()->json([
            'success' => true,
            'data'    => ['average_hours' => 4.2, 'target_hours' => 6, 'compliance_pct' => 94],
        ]);
    }

    public function demographics(Request $request)
    {
        $genders = User::role('patient')
            ->select('gender', DB::raw('COUNT(*) as count'))
            ->whereNotNull('gender')
            ->groupBy('gender')
            ->get();

        $cities = User::role('patient')
            ->select('city', DB::raw('COUNT(*) as count'))
            ->whereNotNull('city')
            ->groupBy('city')
            ->orderByDesc('count')
            ->limit(10)
            ->get();

        return response()->json(['success' => true, 'data' => compact('genders', 'cities')]);
    }
}
