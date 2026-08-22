<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Code de vérification — MEDLAB</title>
</head>
<body style="margin:0;padding:0;background:#f0f4f8;font-family:'Segoe UI',Arial,sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0f4f8;padding:40px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;border-radius:20px;overflow:hidden;box-shadow:0 8px 40px rgba(0,0,0,0.10);">

          {{-- Header --}}
          <tr>
            <td style="background:linear-gradient(135deg,#0A1628 0%,#1a3a5c 50%,#0d9488 100%);padding:40px 48px;text-align:center;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center">
                    <div style="display:inline-block;background:rgba(255,255,255,0.15);border-radius:16px;padding:12px 24px;margin-bottom:16px;">
                      <span style="color:#ffffff;font-size:22px;font-weight:800;letter-spacing:2px;">🧪 MEDLAB</span>
                    </div>
                    <p style="color:rgba(255,255,255,0.75);font-size:14px;margin:0;">Laboratoire d'analyses médicales</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          {{-- Body --}}
          <tr>
            <td style="background:#ffffff;padding:48px;">

              <h1 style="margin:0 0 8px;font-size:26px;font-weight:700;color:#0A1628;">Vérification de votre compte</h1>
              <p style="margin:0 0 32px;font-size:15px;color:#64748b;line-height:1.6;">
                Bonjour <strong style="color:#0A1628;">{{ $user->name }}</strong>,<br>
                Bienvenue sur MEDLAB. Utilisez le code ci-dessous pour vérifier votre adresse e-mail.
              </p>

              {{-- OTP Box --}}
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:32px;">
                <tr>
                  <td align="center">
                    <div style="background:linear-gradient(135deg,#f0fdf9,#e0f7f4);border:2px solid #0d9488;border-radius:16px;padding:32px 40px;display:inline-block;">
                      <p style="margin:0 0 8px;font-size:12px;font-weight:600;color:#0d9488;text-transform:uppercase;letter-spacing:2px;">Votre code de vérification</p>
                      <p style="margin:0;font-size:48px;font-weight:800;letter-spacing:14px;color:#0A1628;font-family:'Courier New',monospace;">{{ $otp }}</p>
                    </div>
                  </td>
                </tr>
              </table>

              {{-- Info --}}
              <table width="100%" cellpadding="0" cellspacing="0" style="background:#fef9ec;border:1px solid #fcd34d;border-radius:12px;margin-bottom:32px;">
                <tr>
                  <td style="padding:16px 20px;">
                    <p style="margin:0;font-size:13px;color:#92400e;line-height:1.6;">
                      ⏱ Ce code expire dans <strong>{{ config('app.otp_expiry_minutes', 10) }} minutes</strong>.<br>
                      🔒 Ne partagez jamais ce code avec personne.
                    </p>
                  </td>
                </tr>
              </table>

              <p style="font-size:13px;color:#94a3b8;line-height:1.6;margin:0;">
                Si vous n'avez pas créé de compte MEDLAB, ignorez cet e-mail. Aucune action n'est requise.
              </p>

            </td>
          </tr>

          {{-- Footer --}}
          <tr>
            <td style="background:#f8fafc;border-top:1px solid #e2e8f0;padding:24px 48px;text-align:center;">
              <p style="margin:0 0 4px;font-size:12px;color:#94a3b8;">© {{ date('Y') }} MEDLAB — Tous droits réservés</p>
              <p style="margin:0;font-size:11px;color:#cbd5e1;">Cet e-mail a été envoyé automatiquement, merci de ne pas y répondre.</p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>

</body>
</html>
