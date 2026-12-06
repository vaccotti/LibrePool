// Persistencia simulada en localStorage mientras no exista backend.
// Reemplazar estas funciones por llamadas a la API real cuando esté disponible.

const STORAGE_KEY = 'librepool.miners';

function readMiners() {
  try {
    return JSON.parse(globalThis.localStorage?.getItem(STORAGE_KEY) ?? '[]');
  } catch {
    return [];
  }
}

function writeMiners(miners) {
  globalThis.localStorage?.setItem(STORAGE_KEY, JSON.stringify(miners));
}

export async function getMiners(userId) {
  return readMiners().filter((miner) => miner.user_id === userId);
}

export async function addMiner({ name, type, user_id }) {
  if (!name?.trim()) throw new Error('El nombre del minero es obligatorio');
  const miner = {
    id: globalThis.crypto?.randomUUID?.() ?? String(Date.now()),
    name: name.trim(),
    type,
    user_id,
    created_at: new Date().toISOString(),
  };
  writeMiners([...readMiners(), miner]);
  return miner;
}

export async function removeMiner(id) {
  writeMiners(readMiners().filter((miner) => miner.id !== id));
}
