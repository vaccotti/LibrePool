// Cliente mínimo de la API pública de mempool.space (o de una instancia propia).
// Todas las funciones devuelven `null` si la petición falla, para que la UI no se rompa.
import { MEMPOOL_API_URL } from '../config';

async function fetchJson(path, { signal } = {}) {
  try {
    const response = await fetch(`${MEMPOOL_API_URL}${path}`, { signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    if (error?.name !== 'AbortError') {
      console.warn(`[mempoolApi] Falló ${path}:`, error.message);
    }
    return null;
  }
}

/** Precio actual de BTC en USD. */
export async function getBitcoinPrice(options) {
  const data = await fetchJson('/v1/prices', options);
  return typeof data?.USD === 'number' ? data.USD : null;
}

async function getMiningSnapshot(options) {
  return fetchJson('/v1/mining/hashrate/3d', options);
}

/** Dificultad actual de la red. */
export async function getNetworkDifficulty(options) {
  const data = await getMiningSnapshot(options);
  return typeof data?.currentDifficulty === 'number' ? data.currentDifficulty : null;
}

/** Hashrate actual de la red en EH/s. */
export async function getNetworkHashrate(options) {
  const data = await getMiningSnapshot(options);
  return typeof data?.currentHashrate === 'number' ? data.currentHashrate / 1e18 : null;
}

/** Último bloque de la cadena: `{ height }`. */
export async function getLatestBlock(options) {
  const height = await fetchJson('/blocks/tip/height', options);
  return typeof height === 'number' ? { height } : null;
}

/** Obtiene todos los datos de red en paralelo (una sola petición de minería). */
export async function getNetworkOverview(options) {
  const [price, mining, block] = await Promise.all([
    getBitcoinPrice(options),
    getMiningSnapshot(options),
    getLatestBlock(options),
  ]);
  return {
    price,
    difficulty: typeof mining?.currentDifficulty === 'number' ? mining.currentDifficulty : null,
    hashrate: typeof mining?.currentHashrate === 'number' ? mining.currentHashrate / 1e18 : null,
    latestBlock: block,
  };
}
