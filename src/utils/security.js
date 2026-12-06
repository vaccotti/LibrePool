// Utilidades de 2FA (TOTP, compatible con Google Authenticator, Authy, etc.).
import { Secret, TOTP } from 'otpauth';

const ISSUER = 'LibrePool';

/** Genera un secreto TOTP aleatorio codificado en base32. */
export function generateTOTPSecret() {
  return new Secret({ size: 20 }).base32;
}

function buildTotp(secret, label) {
  return new TOTP({
    issuer: ISSUER,
    label,
    algorithm: 'SHA1',
    digits: 6,
    period: 30,
    secret: Secret.fromBase32(secret),
  });
}

/** URI otpauth:// para mostrar como código QR. */
export function buildOtpauthUri(secret, accountName) {
  return buildTotp(secret, accountName).toString();
}

/** Verifica un código de 6 dígitos con una ventana de ±1 período. */
export function verifyTOTP(token, secret) {
  if (!/^\d{6}$/.test(token ?? '') || !secret) return false;
  return buildTotp(secret, 'verify').validate({ token, window: 1 }) !== null;
}

/** Genera el código actual (útil para pruebas). */
export function generateTOTP(secret, timestamp = Date.now()) {
  return buildTotp(secret, 'verify').generate({ timestamp });
}
