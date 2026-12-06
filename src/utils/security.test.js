import { buildOtpauthUri, generateTOTP, generateTOTPSecret, verifyTOTP } from './security';

describe('TOTP', () => {
  const secret = generateTOTPSecret();

  it('genera secretos base32', () => {
    expect(secret).toMatch(/^[A-Z2-7]+$/);
    expect(generateTOTPSecret()).not.toBe(secret);
  });

  it('acepta el código actual y rechaza otros', () => {
    const code = generateTOTP(secret);
    expect(verifyTOTP(code, secret)).toBe(true);
    expect(verifyTOTP(code === '000000' ? '111111' : '000000', secret)).toBe(false);
    expect(verifyTOTP('12ab56', secret)).toBe(false);
    expect(verifyTOTP('123456', '')).toBe(false);
  });

  it('construye la URI otpauth', () => {
    const uri = buildOtpauthUri(secret, 'satoshi@example.com');
    expect(uri.startsWith('otpauth://totp/LibrePool:')).toBe(true);
    expect(uri).toContain(`secret=${secret}`);
  });
});
