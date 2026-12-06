// Configuración central de LibrePool.
// Los valores se pueden sobrescribir con variables de entorno (ver .env.example).

const env = import.meta.env ?? {};

export const STRATUM_HOST = env.VITE_STRATUM_HOST || 'pool.librepool.org';
export const STRATUM_PORT = env.VITE_STRATUM_PORT || '3333';
export const STRATUM_BACKUP_PORT = env.VITE_STRATUM_BACKUP_PORT || '5555';
export const STRATUM_URL = `stratum+tcp://${STRATUM_HOST}:${STRATUM_PORT}`;
export const STRATUM_BACKUP_URL = `stratum+tcp://${STRATUM_HOST}:${STRATUM_BACKUP_PORT}`;

export const MEMPOOL_API_URL = (env.VITE_MEMPOOL_API_URL || 'https://mempool.space/api').replace(
  /\/$/,
  '',
);

// Modo demo: usuarios y datos simulados, mientras no exista backend.
// Falla cerrado: en un build de producción está APAGADO salvo que se active con
// VITE_DEMO_MODE=true. En desarrollo y tests está encendido salvo VITE_DEMO_MODE=false.
// Se usa `import.meta.env.*` directamente para que Vite lo reemplace en el build y el
// código demo (incluidas sus credenciales) se elimine por completo de producción.
export const DEMO_MODE =
  import.meta.env.VITE_DEMO_MODE === 'true' ||
  (import.meta.env.DEV === true && import.meta.env.VITE_DEMO_MODE !== 'false');

// Mensaje para las funciones que necesitan el servidor y aún no existen.
export const BACKEND_UNAVAILABLE_MESSAGE =
  'El inicio de sesión todavía no está disponible: el servidor de LibrePool está en desarrollo.';

export const DEMO_USER = {
  email: 'user@example.com',
  password: 'password',
  username: 'user',
  has2FA: true,
};

// Código 2FA aceptado en modo demo (el usuario demo no tiene un secreto TOTP real).
export const DEMO_2FA_CODE = '123456';

// El logo se sirve desde el propio sitio (public/logo.png), sin depender de terceros.
export const LOGO_URL = `${env.BASE_URL ?? '/'}logo.png`;

export const LINKS = {
  website: 'https://thehomemining.club',
  telegram: 'https://t.me/librepool',
  repository: 'https://github.com/vaccotti/LibrePool',
  issues: 'https://github.com/vaccotti/LibrePool/issues',
  securityReport: 'https://github.com/vaccotti/LibrePool/security/advisories/new',
};
