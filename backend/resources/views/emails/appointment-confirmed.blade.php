<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Rendez-vous confirmé — MEDLAB</title>
</head>
<body style="margin:0;padding:0;background:#f0f4f8;font-family:'Segoe UI',Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f0f4f8;padding:40px 0;">
  <tr><td align="center">
    <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;border-radius:20px;overflow:hidden;box-shadow:0 8px 40px rgba(0,0,0,0.10);">

      {{-- Header --}}
      <tr>
        <td style="background:linear-gradient(135deg,#0A1628 0%,#065f46 60%,#0d9488 100%);padding:36px 48px;text-align:center;">
          <span style="color:#fff;font-size:22px;font-weight:800;letter-spacing:2px;">🧪 MEDLAB</span>
          <p style="color:rgba(255,255,255,0.7);font-size:13px;margin:6px 0 0;">Laboratoire d'analyses médicales</p>
        </td>
      </tr>

      {{-- Status banner --}}
      <tr>
        <td style="background:#f0fdf4;border-bottom:3px solid #22c55e;padding:16px 48px;text-align:center;">
          <span style="font-size:32px;">✅</span>
          <p style="margin:4px 0 0;font-size:16px;font-weight:700;color:#166534;">Rendez-vous confirmé !</p>
        </td>
      </tr>

      {{-- Body --}}
      <tr>
        <td style="background:#fff;padding:40px 48px;">
          <p style="font-size:15px;color:#374151;margin:0 0 24px;">
            Bonjour <strong style="color:#0A1628;">{{ $appointment->patient->user->name ?? 'Patient' }}</strong>,<br>
            Votre rendez-vous est <strong style="color:#16a34a;">confirmé</strong>. Voici le récapitulatif :
          </p>

          {{-- Appointment details --}}
          <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0fdf4;border:2px solid #22c55e;border-radius:14px;overflow:hidden;margin-bottom:28px;">
            <tr><td style="background:#16a34a;padding:12px 20px;">
              <span style="color:#fff;font-size:13px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">Votre rendez-vous</span>
            </td></tr>
            <tr><td style="padding:20px;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding:8px 0;font-size:13px;color:#64748b;width:45%;">📆 Date &amp; heure</td>
                  <td style="padding:8px 0;font-size:15px;font-weight:700;color:#0A1628;">
                    {{ $appointment->slot_datetime->locale('fr')->isoFormat('dddd D MMMM YYYY [à] HH[h]mm') }}
                  </td>
                </tr>
                <tr>
                  <td style="padding:8px 0;font-size:13px;color:#64748b;">🏥 Type</td>
                  <td style="padding:8px 0;font-size:14px;font-weight:600;color:#0A1628;">
                    {{ $appointment->type === 'home' ? '🏠 À domicile' : '🏥 Au laboratoire' }}
                  </td>
                </tr>
                @if($appointment->type === 'home' && $appointment->address)
                <tr>
                  <td style="padding:8px 0;font-size:13px;color:#64748b;">📍 Adresse</td>
                  <td style="padding:8px 0;font-size:14px;font-weight:600;color:#0A1628;">{{ $appointment->address }}</td>
                </tr>
                @endif
                @if($appointment->order?->items?->count())
                <tr>
                  <td style="padding:8px 0;font-size:13px;color:#64748b;vertical-align:top;">🔬 Analyses</td>
                  <td style="padding:8px 0;">
                    @foreach($appointment->order->items as $item)
                      <span style="display:inline-block;background:#dcfce7;color:#166534;font-size:12px;font-weight:600;padding:3px 10px;border-radius:20px;margin:2px 2px 2px 0;">{{ $item->item_name }}</span>
                    @endforeach
                  </td>
                </tr>
                @endif
                <tr>
                  <td style="padding:8px 0;font-size:13px;color:#64748b;">🔖 Référence</td>
                  <td style="padding:8px 0;font-size:14px;font-weight:600;color:#0d9488;">#{{ $appointment->id }}</td>
                </tr>
              </table>
            </td></tr>
          </table>

          {{-- Instructions --}}
          <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0f9ff;border:1px solid #7dd3fc;border-radius:12px;margin-bottom:24px;">
            <tr><td style="padding:16px 20px;">
              <p style="margin:0 0 8px;font-size:13px;font-weight:700;color:#0369a1;">📋 Recommandations avant votre visite :</p>
              <ul style="margin:0;padding-left:18px;font-size:13px;color:#075985;line-height:1.8;">
                <li>Être à jeun si des analyses le nécessitent (bilan lipidique, glycémie…)</li>
                <li>Apporter votre carte d'identité et carte d'assurance maladie</li>
                <li>Arriver 5 minutes avant l'heure prévue</li>
                @if($appointment->type === 'home')
                <li>Rester accessible par téléphone pour notre technicien</li>
                @endif
              </ul>
            </td></tr>
          </table>

          <p style="font-size:13px;color:#94a3b8;margin:0;">
            Pour modifier ou annuler votre rendez-vous, connectez-vous à votre espace patient ou contactez-nous.
          </p>
        </td>
      </tr>

      {{-- Footer --}}
      <tr>
        <td style="background:#f8fafc;border-top:1px solid #e2e8f0;padding:20px 48px;text-align:center;">
          <p style="margin:0 0 3px;font-size:12px;color:#94a3b8;">© {{ date('Y') }} MEDLAB — Tous droits réservés</p>
          <p style="margin:0;font-size:11px;color:#cbd5e1;">Cet e-mail a été envoyé automatiquement, merci de ne pas y répondre.</p>
        </td>
      </tr>

    </table>
  </td></tr>
</table>
</body>
</html>
