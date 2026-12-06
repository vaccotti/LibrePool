// Validaciones de formularios del perfil.
// Son una primera barrera para la experiencia de usuario: el backend DEBE repetirlas,
// porque cualquier comprobación hecha en el navegador se puede saltar.

export const MIN_PASSWORD_LENGTH = 8;

// Formatos de imagen permitidos para el avatar. SVG queda excluido a propósito:
// puede contener scripts y, si un servidor lo sirve desde el mismo dominio, permite XSS.
export const AVATAR_ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/gif'];
export const AVATAR_MAX_BYTES = 2 * 1024 * 1024; // 2 MB

/** Devuelve un mensaje de error o `null` si el archivo es un avatar válido. */
export function validateAvatarFile(file) {
  if (!file) return 'No se seleccionó ningún archivo.';
  if (!AVATAR_ALLOWED_TYPES.includes(file.type)) {
    return 'Formato no permitido. Usa una imagen PNG, JPG, WebP o GIF.';
  }
  if (file.size > AVATAR_MAX_BYTES) {
    return 'La imagen es demasiado grande. El máximo es 2 MB.';
  }
  return null;
}

/** Devuelve un mensaje de error o `null` si el cambio de contraseña es válido. */
export function validatePasswordChange({ current, next, confirm }) {
  if (!current) return 'Ingresa tu contraseña actual.';
  if (!next || next.length < MIN_PASSWORD_LENGTH) {
    return `La nueva contraseña debe tener al menos ${MIN_PASSWORD_LENGTH} caracteres.`;
  }
  if (next === current) return 'La nueva contraseña debe ser distinta de la actual.';
  if (next !== confirm) return 'Las contraseñas no coinciden.';
  return null;
}
