// Generadores de datos simulados para el modo demo.
// Hashrate en TH/s, potencia en W, temperatura en °C, porcentajes 0–100.

const MINER_PROFILES = [
  { type: 'asic', name: 'Antminer S19', hashrate: [90, 110], power: [3000, 3400] },
  { type: 'asic', name: 'Whatsminer M30S', hashrate: [80, 100], power: [3200, 3500] },
  { type: 'asic', name: 'Bitaxe', hashrate: [0.4, 1.2], power: [12, 20] },
  { type: 'nerdminer', name: 'NerdMiner', hashrate: [0.00004, 0.00008], power: [1, 2] },
];

const random = (min, max, rng) => min + rng() * (max - min);

export function generateMockMinerData(count = 5, rng = Math.random) {
  return Array.from({ length: count }, (_, index) => {
    const profile = MINER_PROFILES[Math.floor(rng() * MINER_PROFILES.length)];
    const roll = rng();
    const status = roll > 0.9 ? 'error' : roll > 0.75 ? 'warning' : 'active';
    return {
      id: index + 1,
      name: `${profile.name} #${index + 1}`,
      type: profile.type,
      hashrate: status === 'error' ? 0 : random(...profile.hashrate, rng),
      power: status === 'error' ? 0 : random(...profile.power, rng),
      temperature: random(45, status === 'warning' ? 90 : 75, rng),
      status,
    };
  });
}

export function generateMockStats(miners = [], rng = Math.random) {
  const totalHashrate = miners.reduce((sum, miner) => sum + miner.hashrate, 0);
  return {
    total_hashrate: totalHashrate,
    rejection_rate: random(0.1, 2, rng),
    found_blocks: Math.floor(random(0, 3, rng)),
    last_block_time: new Date(Date.now() - random(1, 90, rng) * 86400000).toISOString(),
    probability: random(0.01, 1, rng), // porcentaje 0–100
  };
}

export function generateMockChartData(hours = 24, rng = Math.random, now = new Date()) {
  return Array.from({ length: hours }, (_, index) => {
    const date = new Date(now.getTime() - (hours - 1 - index) * 3600000);
    return {
      time: `${String(date.getHours()).padStart(2, '0')}:00`,
      hashrate: random(250, 320, rng),
      efficiency: random(95, 99.9, rng),
    };
  });
}
