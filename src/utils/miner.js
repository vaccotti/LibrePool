/** Convierte un nombre libre en un identificador de worker válido para Stratum. */
export function toWorkerName(name) {
  return (
    (name ?? '')
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'default'
  );
}

/** Usuario Stratum completo: librepool.<usuario>.<worker> */
export function buildStratumUser(username, minerName) {
  return `librepool.${username}.${toWorkerName(minerName)}`;
}
