<?php

namespace App\Http\Controllers\Api\V1\AI;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class TestRecommenderController extends Controller
{
    public function suggest(Request $request)
    {
        $request->validate(['symptoms' => 'required|array|min:1']);

        $symptomMap = [
            'fatigue'     => ['NFS', 'GLU', 'TSH'],
            'thirst'      => ['GLU', 'HBA1C'],
            'jaundice'    => ['BIL', 'ALT', 'AST'],
            'anemia'      => ['NFS', 'FER', 'VIT_B12'],
            'hypertension'=> ['KALI', 'CREA', 'UREE'],
        ];

        $suggested = collect($request->symptoms)
            ->flatMap(fn($s) => $symptomMap[strtolower($s)] ?? [])
            ->unique()->values();

        $tests = \App\Models\Test::whereIn('code', $suggested)->where('is_active', true)->get();

        return response()->json(['success' => true, 'data' => $tests]);
    }
}
