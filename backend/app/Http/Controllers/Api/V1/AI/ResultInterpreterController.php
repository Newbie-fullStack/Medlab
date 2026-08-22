<?php

namespace App\Http\Controllers\Api\V1\AI;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class ResultInterpreterController extends Controller
{
    public function interpret(Request $request)
    {
        $data = $request->validate([
            'result_id' => 'required|exists:results,id',
        ]);

        $result = \App\Models\Result::with(['test.referenceRanges', 'orderItem.order.patient.user'])->findOrFail($data['result_id']);

        // Try GPT-4o if API key is configured
        $openaiKey = config('services.openai.api_key');
        if ($openaiKey) {
            try {
                $aiInterpretation = $this->getGPT4oInterpretation($result);
                return response()->json(['success' => true, 'data' => $aiInterpretation]);
            } catch (\Exception $e) {
                \Log::warning('GPT-4o interpretation failed: ' . $e->getMessage());
                // Fallback to rule-based interpretation
            }
        }

        // Rule-based fallback interpretation
        $interpretation = [
            'result_id'    => $result->id,
            'test_name'    => $result->test->name_fr,
            'value'        => $result->value,
            'unit'         => $result->unit,
            'is_abnormal'  => $result->is_abnormal,
            'is_critical'  => $result->is_critical,
            'interpretation' => $result->is_critical
                ? 'Valeur critique — nécessite une attention immédiate'
                : ($result->is_abnormal ? 'Valeur en dehors des normes' : 'Valeur dans les normes de référence'),
            'recommendation' => $result->is_abnormal
                ? 'Consulter un médecin pour interprétation clinique'
                : 'Aucune action requise',
            'ai_generated' => false,
        ];

        return response()->json(['success' => true, 'data' => $interpretation]);
    }

    private function getGPT4oInterpretation($result): array
    {
        $patient = $result->orderItem->order->patient;
        $test = $result->test;
        $referenceRanges = $test->referenceRanges;

        $prompt = "Interprète ce résultat d'analyse médicale pour un patient de {$patient->user->age} ans, genre: {$patient->user->gender}:

Test: {$test->name_fr} ({$test->name_en})
Valeur: {$result->value} {$result->unit}
Valeurs de référence: " . $referenceRanges->map(fn($r) => "{$r->gender}: {$r->min_value}-{$r->max_value} {$r->unit}")->implode(', ') . "

Donne une interprétation en français simple pour le patient, indique si c'est normal ou anormal, et donne une recommandation. Format JSON avec: interpretation (texte), status (normal/attention/critique), recommendation (texte).";

        $response = \Http::withHeaders([
            'Authorization' => 'Bearer ' . config('services.openai.api_key'),
            'Content-Type' => 'application/json',
        ])->post('https://api.openai.com/v1/chat/completions', [
            'model' => 'gpt-4o',
            'messages' => [
                ['role' => 'system', 'content' => 'Tu es un assistant médical spécialisé en interprétation d\'analyses de laboratoire. Tu dois être précis mais rassurant.'],
                ['role' => 'user', 'content' => $prompt]
            ],
            'temperature' => 0.3,
            'max_tokens' => 500,
        ]);

        $aiResponse = $response->json()['choices'][0]['message']['content'] ?? null;
        
        // Parse AI response (expecting JSON)
        $aiData = json_decode($aiResponse, true) ?? [
            'interpretation' => $aiResponse ?? 'Interprétation non disponible',
            'status' => $result->is_critical ? 'critique' : ($result->is_abnormal ? 'attention' : 'normal'),
            'recommendation' => 'Consultez votre médecin pour interprétation personnalisée.',
        ];

        return [
            'result_id'     => $result->id,
            'test_name'     => $result->test->name_fr,
            'value'         => $result->value,
            'unit'          => $result->unit,
            'is_abnormal'   => $result->is_abnormal,
            'is_critical'   => $result->is_critical,
            'interpretation' => $aiData['interpretation'],
            'recommendation' => $aiData['recommendation'],
            'ai_generated'  => true,
        ];
    }
}
