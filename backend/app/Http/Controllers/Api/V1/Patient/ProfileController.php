<?php

namespace App\Http\Controllers\Api\V1\Patient;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class ProfileController extends Controller
{
    public function show(Request $request)
    {
        return response()->json(['success' => true, 'data' => $request->user()->load('patient')]);
    }

    public function update(Request $request)
    {
        $request->user()->update($request->only(['name', 'phone', 'address', 'city', 'postal_code', 'locale']));
        return response()->json(['success' => true, 'data' => $request->user()]);
    }

    public function uploadInsuranceCard(Request $request)
    {
        return response()->json(['success' => true]);
    }

    public function familyMembers(Request $request)
    {
        return response()->json(['success' => true, 'data' => []]);
    }

    public function addFamilyMember(Request $request)
    {
        return response()->json(['success' => true, 'data' => []]);
    }

    public function updateFamilyMember(Request $request, $id)
    {
        return response()->json(['success' => true]);
    }

    public function deleteFamilyMember(Request $request, $id)
    {
        return response()->json(['success' => true]);
    }

    public function notifications(Request $request)
    {
        return response()->json(['success' => true, 'data' => []]);
    }

    public function markNotificationAsRead(Request $request, $id)
    {
        return response()->json(['success' => true]);
    }

    public function markAllNotificationsAsRead(Request $request)
    {
        return response()->json(['success' => true]);
    }
}
