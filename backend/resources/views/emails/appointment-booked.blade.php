<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Demande de rendez-vous — MEDLAB</title>
</head>
<body style="margin:0;padding:0;background:#f0f4f8;font-family:'Segoe UI',Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f0f4f8;padding:40px 0;">
  <tr><td align="center">
    <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;border-radius:20px;overflow:hidden;box-shadow:0 8px 40px rgba(0,0,0,0.10);">

      {{-- Header --}}
      <tr>
        <td style="background:linear-gradient(135deg,#0A1628 0%,#1a3a5c 60%,#0d9488 100%);padding:36px 48px;text-align:center;">
          <span style="color:#fff;font-size:22px;font-weight:800;letter-spacing:2px;">🧪 MEDLAB</span>
          <p style="color:rgba(255,255,255,0.7);font-size:13px;margin:6px 0 0;">Laboratoire d'analyses médicales</p>
        </td>
      </tr>

      {{-- Status banner --}}
      <tr>
        <td style="background:#fef9ec;border-bottom:3px solid #f59e0b;padding:16px 48px;text-align:center;">
          <span style="font-size:28px;">📅</span>
          <p style="margin:4px 0 0;font-size:15px;font-weight:700;color:#92400e;">Demande reçue — En attente de confirmation</p>
        </td>
      </tr>

      {{-- Body --}}
      <tr>
        <td style="background:#fff;padding:40px 48px;">
          <p style="font-size:15px;color:#374151;margin:0 0 24px;">
            Bonjour <strong style="color:#0A1628;">{{ $appointment->patient->user->name ?? 'Patient' }}</strong>,<br>
            Votre demande de rendez-vous a bien été enregistrée. Nous vous enverrons une confirmation dès validation par notre équipe.
          </p>

          {{-- Appointment details --}}
          <table width="100%" cellpadding="0" cellspacing="0" style="background:#f8fafc;border-radius:14px;overflow:hidden;margin-bottom:28px;">
            <tr><td style="background:#0A1628;padding:12px 20px;">
              <span style="color:#fff;font-size:13px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">Détails du rendez-vous</span>
            </td></tr>
            <tr><td style="padding:20px;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding:7px 0;font-size:13px;color:#64748b;width:45%;">📆 Date &amp; heure</td>
                  <td style="padding:7px 0;font-size:14px;font-weight:600;color:#0A1628;">
                    {{ $appointment->slot_datetime->locale('fr')->isoFormat('dddd D MMMM YYYY [à] HH[h]mm') }}
                  </td>
                </tr>
                <tr>
                  <td style="padding:7px 0;font-size:13px;color:#64748b;">🏥 Type</td>
                  <td style="padding:7px 0;font-size:14px;font-weight:600;color:#0A1628;">
                    {{ $appointment->type === 'home' ? '🏠 À domicile' : '🏥 Au laboratoire' }}
                  </td>
                </tr>
                @if($appointment->type === 'home' && $appointment->address)
                <tr>
                  <td style="padding:7px 0;font-size:13px;color:#64748b;">📍 Adresse</td>
                  <td style="padding:7px 0;font-size:14px;font-weight:600;color:#0A1628;">{{ $appointment->address }}</td>
                </tr>
                @endif
                @if($appointment->notes)
                <tr>
                  <td style="padding:7px 0;font-size:13px;color:#64748b;">📝 Notes</td>
                  <td style="padding:7px 0;font-size:14px;color:#374151;">{{ $appointment->notes }}</td>
                </tr>
                @endif
                <tr>
                  <td style="padding:7px 0;font-size:13px;color:#64748b;">🔖 Référence</td>
                  <td style="padding:7px 0;font-size:14px;font-weight:600;color:#0d9488;">#{{ $appointment->id }}</td>
                </tr>
              </table>
            </td></tr>
          </table>

          <table width="100%" cellpadding="0" cellspacing="0" style="background:#fef9ec;border:1px solid #fcd34d;border-radius:12px;margin-bottom:28px;">
            <tr><td style="padding:14px 18px;">
              <p style="margin:0;font-size:13px;color:#92400e;line-height:1.6;">
                ⏳ Vous recevrez un <strong>email de confirmation</strong> dès que votre rendez-vous sera validé par notre équipe.<br>
                Pour toute question, contactez-nous à <a href="mailto:mohamedghanimi14@gmail.com" style="color:#0d9488;">contact@medlab.ma</a>
              </p>
            </td></tr>
          </table>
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
