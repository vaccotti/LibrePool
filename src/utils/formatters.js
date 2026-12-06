// Funciones de formato compartidas por los componentes.
// Convención: hashrate en TH/s, potencia en W, porcentajes en escala 0–100.

const isValidNumber = (value) => typeof value === 'number' && Number.isFinite(value);

const HASHRATE_UNITS = ['H/s', 'KH/s', 'MH/s', 'GH/s', 'TH/s', 'PH/s', 'EH/s', 'ZH/s'];
const TH_INDEX = 4;

/** Formatea un hashrate expresado en TH/s eligiendo la unidad más legible. */
export function formatHashrate(ths, decimals = 2) {
  if (!isValidNumber(ths) || ths <= 0) return '0 H/s';
  let value = ths;
  let index = TH_INDEX;
  while (value >= 1000 && index < HASHRATE_UNITS.length - 1) {
    value /= 1000;
    index += 1;
  }
  while (value < 1 && index > 0) {
    value *= 1000;
    index -= 1;
  }
  return `${value.toFixed(decimals)} ${HASHRATE_UNITS[index]}`;
}

/** Formatea un porcentaje en escala 0–100. */
export function formatPercentage(value, decimals = 2) {
  if (!isValidNumber(value)) return '0%';
  return `${value.toFixed(decimals)}%`;
}

const DIFFICULTY_UNITS = [
  { value: 1e18, suffix: 'E' },
  { value: 1e15, suffix: 'P' },
  { value: 1e12, suffix: 'T' },
  { value: 1e9, suffix: 'G' },
  { value: 1e6, suffix: 'M' },
  { value: 1e3, suffix: 'K' },
];

/** Formatea una dificultad con sufijo (K, M, G, T, P, E). */
export function formatDifficulty(value, decimals = 2) {
  if (!isValidNumber(value) || value <= 0) return '0';
  const unit = DIFFICULTY_UNITS.find((u) => value >= u.value);
  return unit ? `${(value / unit.value).toFixed(decimals)} ${unit.suffix}` : value.toFixed(0);
}

/** Formatea una potencia expresada en vatios. */
export function formatPower(watts, decimals = 2) {
  if (!isValidNumber(watts) || watts <= 0) return '0 W';
  if (watts >= 1e6) return `${(watts / 1e6).toFixed(decimals)} MW`;
  if (watts >= 1e3) return `${(watts / 1e3).toFixed(decimals)} kW`;
  return `${Math.round(watts)} W`;
}

/** Formatea una temperatura en grados Celsius. */
export function formatTemperature(celsius, decimals = 1) {
  if (!isValidNumber(celsius)) return '-- °C';
  return `${celsius.toFixed(decimals)} °C`;
}

/** Formatea un precio en USD. */
export function formatUsd(value) {
  if (!isValidNumber(value)) return '--';
  return new Intl.NumberFormat('es', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

/** Divide sin producir NaN ni Infinity. */
export function safeDivide(numerator, denominator, fallback = 0) {
  if (!isValidNumber(numerator) || !isValidNumber(denominator) || denominator === 0) {
    return fallback;
  }
  return numerator / denominator;
}

const TIME_UNITS = [
  { seconds: 31536000, singular: 'año', plural: 'años' },
  { seconds: 2592000, singular: 'mes', plural: 'meses' },
  { seconds: 86400, singular: 'día', plural: 'días' },
  { seconds: 3600, singular: 'hora', plural: 'horas' },
  { seconds: 60, singular: 'minuto', plural: 'minutos' },
];

/** Devuelve el tiempo transcurrido desde `date`, p. ej. "3 horas". */
export function timeAgo(date, now = new Date()) {
  const time = date instanceof Date ? date.getTime() : new Date(date).getTime();
  if (!Number.isFinite(time)) return '--';
  const seconds = Math.max(0, Math.floor((now.getTime() - time) / 1000));
  for (const unit of TIME_UNITS) {
    const amount = Math.floor(seconds / unit.seconds);
    if (amount >= 1) return `${amount} ${amount === 1 ? unit.singular : unit.plural}`;
  }
  return `${seconds} ${seconds === 1 ? 'segundo' : 'segundos'}`;
}
