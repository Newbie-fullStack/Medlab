<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Models\Test;
use Illuminate\Http\Request;

class TestController extends Controller
{
    public function index(Request $request)
    {
        $query = Test::with('category');

        if ($request->filled('search')) {
            $s = $request->search;
            $query->where(fn($q) => $q->where('name_fr', 'like', "%$s%")
                ->orWhere('code', 'like', "%$s%"));
        }

        if ($request->filled('category_id')) {
            $query->where('category_id', $request->category_id);
        }

        if ($request->filled('active')) {
            $query->where('is_active', $request->boolean('active'));
        }

        $tests = $query->orderBy('category_id')->orderBy('name_fr')
            ->paginate($request->integer('per_page', 20));

        return response()->json(['success' => true, 'data' => $tests]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'category_id'            => 'required|exists:test_categories,id',
            'code'                   => 'required|string|unique:tests',
            'name_fr'                => 'required|string',
            'name_ar'                => 'nullable|string',
            'name_en'                => 'nullable|string',
            'description_fr'         => 'nullable|string',
            'price'                  => 'required|numeric|min:0',
            'turnaround_hours'       => 'required|integer|min:1',
            'sample_type'            => 'required|string',
            'requires_fasting'       => 'boolean',
            'is_active'              => 'boolean',
            'is_urgent_available'    => 'boolean',
            'urgent_price'           => 'nullable|numeric',
            'urgent_turnaround_hours'=> 'nullable|integer',
        ]);

        $test = Test::create($data);
        return response()->json(['success' => true, 'data' => $test->load('category')], 201);
    }

    public function show($id)
    {
        $test = Test::with(['category', 'referenceRanges'])->findOrFail($id);
        return response()->json(['success' => true, 'data' => $test]);
    }

    public function update(Request $request, $id)
    {
        $test = Test::findOrFail($id);
        $data = $request->validate([
            'category_id'  => 'sometimes|exists:test_categories,id',
            'code'         => "sometimes|string|unique:tests,code,$id",
            'name_fr'      => 'sometimes|string',
            'price'        => 'sometimes|numeric|min:0',
            'turnaround_hours' => 'sometimes|integer|min:1',
            'is_active'    => 'sometimes|boolean',
        ]);
        $test->update($data);
        return response()->json(['success' => true, 'data' => $test->fresh('category')]);
    }

    public function destroy($id)
    {
        Test::findOrFail($id)->delete();
        return response()->json(['success' => true, 'message' => 'Analyse supprimée']);
    }
}
