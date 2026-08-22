<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Rendez-vous annulé — MEDLAB</title>
</head>
<body style="margin:0;padding:0;background:#f0f4f8;font-family:'Segoe UI',Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f0f4f8;padding:40px 0;">
  <tr><td align="center">
    <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;border-radius:20px;overflow:hidden;box-shadow:0 8px 40px rgba(0,0,0,0.10);">

      {{-- Header --}}
      <tr>
        <td style="background:linear-gradient(135deg,#0A1628 0%,#7f1d1d 60%,#dc2626 100%);padding:36px 48px;text-align:center;">
          <span style="color:#fff;font-size:22px;font-weight:800;letter-spacing:2px;">🧪 MEDLAB</span>
          <p style="color:rgba(255,255,255,0.7);font-size:13px;margin:6px 0 0;">Laboratoire d'analyses médicales</p>
        </td>
      </tr>

      {{-- Status banner --}}
      <tr>
        <td style="background:#fef2f2;border-bottom:3px solid #ef4444;padding:16px 48px;text-align:center;">
          <span style="font-size:32px;">❌</span>
          <p style="margin:4px 0 0;font-size:16px;font-weight:700;color:#991b1b;">Rendez-vous annulé</p>
        </td>
      </tr>

      {{-- Body --}}
      <tr>
        <td style="background:#fff;padding:40px 48px;">
          <p style="font-size:15px;color:#374151;margin:0 0 24px;">
            Bonjour <strong style="color:#0A1628;">{{ $appointment->patient->user->name ?? 'Patient' }}</strong>,<br>
            Votre rendez-vous a été <strong style="color:#dc2626;">annulé</strong>. Voici le récapitulatif :
          </p>

          {{-- Appointment details --}}
          <table width="100%" cellpadding="0" cellspacing="0" style="background:#fef2f2;border:2px solid #fca5a5;border-radius:14px;overflow:hidden;margin-bottom:28px;">
            <tr><td style="background:#dc2626;padding:12px 20px;">
              <span style="color:#fff;font-size:13px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">Rendez-vous annulé</span>
            </td></tr>
            <tr><td style="padding:20px;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding:7px 0;font-size:13px;color:#64748b;width:45%;">📆 Date &amp; heure</td>
                  <td style="padding:7px 0;font-size:14px;font-weight:600;color:#0A1628;text-decoration:line-through;color:#9ca3af;">
                    {{ $appointment->slot_datetime->locale('fr')->isoFormat('dddd D MMMM YYYY [à] HH[h]mm') }}
                  </td>
                </tr>
                <tr>
                  <td style="padding:7px 0;font-size:13px;color:#64748b;">🏥 Type</td>
                  <td style="padding:7px 0;font-size:14px;font-weight:600;color:#6b7280;">
                    {{ $appointment->type === 'home' ? '🏠 À domicile' : '🏥 Au laboratoire' }}
                  </td>
                </tr>
                @if($reason)
                <tr>
                  <td style="padding:7px 0;font-size:13px;color:#64748b;vertical-align:top;">📝 Motif</td>
                  <td style="padding:7px 0;font-size:14px;color:#374151;">{{ $reason }}</td>
                </tr>
                @endif
                <tr>
                  <td style="padding:7px 0;font-size:13px;color:#64748b;">🔖 Référence</td>
                  <td style="padding:7px 0;font-size:14px;font-weight:600;color:#0d9488;">#{{ $appointment->id }}</td>
                </tr>
              </table>
            </td></tr>
          </table>

          {{-- CTA reprendre RDV --}}
          <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
            <tr><td align="center">
              <a href="{{ config('app.frontend_url', 'http://localhost:5173') }}/patient/appointments"
                 style="display:inline-block;background:linear-gradient(135deg,#0d9488,#0A1628);color:#fff;font-size:14px;font-weight:700;padding:14px 36px;border-radius:12px;text-decoration:none;letter-spacing:0.5px;">
                📅 Prendre un nouveau rendez-vous
              </a>
            </td></tr>
          </table>

          <p style="font-size:13px;color:#94a3b8;text-align:center;margin:0;">
            Pour toute question, contactez-nous à
            <a href="mailto:contact@medlab.ma" style="color:#0d9488;">contact@medlab.ma</a>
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
