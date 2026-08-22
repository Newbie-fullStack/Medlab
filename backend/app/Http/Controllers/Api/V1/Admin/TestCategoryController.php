<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Models\TestCategory;
use Illuminate\Http\Request;

class TestCategoryController extends Controller
{
    public function index()
    {
        $categories = TestCategory::withCount('tests')->orderBy('order')->get();
        return response()->json(['success' => true, 'data' => $categories]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'code'       => 'required|string|unique:test_categories',
            'name_fr'    => 'required|string',
            'name_ar'    => 'nullable|string',
            'name_en'    => 'nullable|string',
            'icon'       => 'nullable|string',
            'order'      => 'nullable|integer',
            'is_active'  => 'boolean',
        ]);
        $category = TestCategory::create($data);
        return response()->json(['success' => true, 'data' => $category], 201);
    }

    public function show($id)
    {
        $category = TestCategory::withCount('tests')->with('tests')->findOrFail($id);
        return response()->json(['success' => true, 'data' => $category]);
    }

    public function update(Request $request, $id)
    {
        $category = TestCategory::findOrFail($id);
        $data = $request->validate([
            'name_fr'   => 'sometimes|string',
            'name_ar'   => 'nullable|string',
            'icon'      => 'nullable|string',
            'order'     => 'nullable|integer',
            'is_active' => 'boolean',
        ]);
        $category->update($data);
        return response()->json(['success' => true, 'data' => $category]);
    }

    public function destroy($id)
    {
        TestCategory::findOrFail($id)->delete();
        return response()->json(['success' => true, 'message' => 'Catégorie supprimée']);
    }
}
