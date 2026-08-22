<?php

namespace App\Http\Controllers\Api\V1\AI;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class ChatbotController extends Controller
{
    public function chat(Request $request)
    {
        $request->validate(['message' => 'required|string|max:500']);

        $message = strtolower($request->message);
        $reply   = 'Je suis désolé, je ne comprends pas votre question. Veuillez contacter notre équipe.';

        $responses = [
            ['keywords' => ['résultat', 'result'], 'reply' => 'Vos résultats sont disponibles dans la section "Résultats" de votre espace patient dès leur validation par le biologiste.'],
            ['keywords' => ['rendez-vous', 'appointment', 'rdv'], 'reply' => 'Vous pouvez prendre rendez-vous en ligne depuis votre espace patient ou appeler le laboratoire.'],
            ['keywords' => ['jeun', 'fasting'], 'reply' => 'Pour les analyses nécessitant un jeûne, veuillez ne rien manger ni boire (sauf eau) pendant 8 à 12 heures avant le prélèvement.'],
            ['keywords' => ['heure', 'délai', 'temps'], 'reply' => 'Le délai de rendu des résultats varie selon l\'analyse. En général : 4 à 6 heures pour les analyses courantes, 24 à 48h pour les analyses spécialisées.'],
            ['keywords' => ['prix', 'tarif', 'coût'], 'reply' => 'Les tarifs sont disponibles dans notre catalogue. Vous pouvez consulter la page Tarifs sur notre site.'],
            ['keywords' => ['assurance', 'mutuelle', 'cnops', 'cnss'], 'reply' => 'Nous acceptons CNOPS, CNSS, RMA, Allianz et autres mutuelles. Présentez votre carte d\'immatriculation au moment du prélèvement.'],
        ];

        foreach ($responses as $r) {
            foreach ($r['keywords'] as $kw) {
                if (str_contains($message, $kw)) {
                    $reply = $r['reply'];
                    break 2;
                }
            }
        }

        return response()->json(['success' => true, 'data' => ['reply' => $reply]]);
    }
}
