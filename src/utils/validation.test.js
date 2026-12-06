import { AVATAR_MAX_BYTES, validateAvatarFile, validatePasswordChange } from './validation';

const fakeFile = (type, size = 1000) => ({ type, size });

describe('validateAvatarFile', () => {
  it.each(['image/png', 'image/jpeg', 'image/webp', 'image/gif'])('acepta %s', (type) => {
    expect(validateAvatarFile(fakeFile(type))).toBeNull();
  });

  it('rechaza SVG (puede contener scripts)', () => {
    expect(validateAvatarFile(fakeFile('image/svg+xml'))).toMatch(/Formato no permitido/);
  });

  it('rechaza archivos que no son imagen', () => {
    expect(validateAvatarFile(fakeFile('text/html'))).toMatch(/Formato no permitido/);
  });

  it('rechaza imágenes de más de 2 MB', () => {
    expect(validateAvatarFile(fakeFile('image/png', AVATAR_MAX_BYTES + 1))).toMatch(/2 MB/);
  });

  it('rechaza la ausencia de archivo', () => {
    expect(validateAvatarFile(undefined)).not.toBeNull();
  });
});

describe('validatePasswordChange', () => {
  const ok = { current: 'actual123', next: 'nueva-segura', confirm: 'nueva-segura' };

  it('acepta un cambio válido', () => {
    expect(validatePasswordChange(ok)).toBeNull();
  });

  it('exige la contraseña actual', () => {
    expect(validatePasswordChange({ ...ok, current: '' })).toMatch(/actual/);
  });

  it('exige un largo mínimo', () => {
    expect(validatePasswordChange({ ...ok, next: 'corta', confirm: 'corta' })).toMatch(/8/);
  });

  it('exige que sea distinta de la actual', () => {
    expect(
      validatePasswordChange({
        current: 'misma-clave',
        next: 'misma-clave',
        confirm: 'misma-clave',
      }),
    ).toMatch(/distinta/);
  });

  it('exige que la confirmación coincida', () => {
    expect(validatePasswordChange({ ...ok, confirm: 'otra-cosa' })).toMatch(/no coinciden/);
  });
});
