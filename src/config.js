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

// Mientras no exista backend, la app funciona en modo demo.
export const DEMO_MODE = env.VITE_DEMO_MODE !== 'false';

export const DEMO_USER = {
  email: 'user@example.com',
  password: 'password',
  username: 'user',
  has2FA: true,
};

// Código 2FA aceptado en modo demo (el usuario demo no tiene un secreto TOTP real).
export const DEMO_2FA_CODE = '123456';

export const LOGO_URL =
  'https://4tsix0yujj.ufs.sh/f/2vMRHqOYUHc0TYRR4v5OC5NA8gnBVpXH1xYGvSUuPebwsFoR';

export const LINKS = {
  website: 'https://thehomemining.club',
  telegram: 'https://t.me/librepool',
  repository: 'https://github.com/vaccotti/LibrePool',
  issues: 'https://github.com/vaccotti/LibrePool/issues',
  securityReport: 'https://github.com/vaccotti/LibrePool/security/advisories/new',
};
