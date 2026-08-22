<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Réinitialisation du mot de passe — MEDLAB</title>
</head>
<body style="margin:0;padding:0;background:#f0f4f8;font-family:'Segoe UI',Arial,sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0f4f8;padding:40px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;border-radius:20px;overflow:hidden;box-shadow:0 8px 40px rgba(0,0,0,0.10);">

          {{-- Header --}}
          <tr>
            <td style="background:linear-gradient(135deg,#0A1628 0%,#7c3aed 60%,#0d9488 100%);padding:40px 48px;text-align:center;">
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

              {{-- Icon --}}
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
                <tr>
                  <td align="center">
                    <div style="width:72px;height:72px;border-radius:50%;background:linear-gradient(135deg,#fef3c7,#fde68a);display:flex;align-items:center;justify-content:center;margin:0 auto;font-size:36px;line-height:72px;text-align:center;">
                      🔑
                    </div>
                  </td>
                </tr>
              </table>

              <h1 style="margin:0 0 8px;font-size:26px;font-weight:700;color:#0A1628;text-align:center;">Réinitialisation du mot de passe</h1>
              <p style="margin:0 0 32px;font-size:15px;color:#64748b;line-height:1.6;text-align:center;">
                Bonjour <strong style="color:#0A1628;">{{ $user->name }}</strong>,<br>
                Vous avez demandé à réinitialiser votre mot de passe. Voici votre code :
              </p>

              {{-- OTP Box --}}
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:32px;">
                <tr>
                  <td align="center">
                    <div style="background:linear-gradient(135deg,#faf5ff,#ede9fe);border:2px solid #7c3aed;border-radius:16px;padding:32px 40px;display:inline-block;">
                      <p style="margin:0 0 8px;font-size:12px;font-weight:600;color:#7c3aed;text-transform:uppercase;letter-spacing:2px;">Code de réinitialisation</p>
                      <p style="margin:0;font-size:48px;font-weight:800;letter-spacing:14px;color:#0A1628;font-family:'Courier New',monospace;">{{ $otp }}</p>
                    </div>
                  </td>
                </tr>
              </table>

              {{-- Steps --}}
              <table width="100%" cellpadding="0" cellspacing="0" style="background:#f8fafc;border-radius:12px;margin-bottom:32px;">
                <tr>
                  <td style="padding:20px 24px;">
                    <p style="margin:0 0 12px;font-size:13px;font-weight:600;color:#0A1628;">Comment procéder :</p>
                    <table width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="padding:4px 0;font-size:13px;color:#475569;">
                          <span style="display:inline-block;width:22px;height:22px;border-radius:50%;background:#0d9488;color:#fff;font-size:11px;font-weight:700;text-align:center;line-height:22px;margin-right:10px;">1</span>
                          Retournez sur la page de réinitialisation
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:4px 0;font-size:13px;color:#475569;">
                          <span style="display:inline-block;width:22px;height:22px;border-radius:50%;background:#0d9488;color:#fff;font-size:11px;font-weight:700;text-align:center;line-height:22px;margin-right:10px;">2</span>
                          Entrez ce code à 6 chiffres
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:4px 0;font-size:13px;color:#475569;">
                          <span style="display:inline-block;width:22px;height:22px;border-radius:50%;background:#0d9488;color:#fff;font-size:11px;font-weight:700;text-align:center;line-height:22px;margin-right:10px;">3</span>
                          Choisissez un nouveau mot de passe sécurisé
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              {{-- Warning --}}
              <table width="100%" cellpadding="0" cellspacing="0" style="background:#fef2f2;border:1px solid #fca5a5;border-radius:12px;margin-bottom:32px;">
                <tr>
                  <td style="padding:16px 20px;">
                    <p style="margin:0;font-size:13px;color:#991b1b;line-height:1.6;">
                      ⏱ Ce code expire dans <strong>{{ config('app.otp_expiry_minutes', 10) }} minutes</strong>.<br>
                      🔒 Si vous n'avez pas fait cette demande, sécurisez votre compte immédiatement.
                    </p>
                  </td>
                </tr>
              </table>

              <p style="font-size:13px;color:#94a3b8;line-height:1.6;margin:0;text-align:center;">
                Si vous n'avez pas demandé cette réinitialisation, ignorez cet e-mail.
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
