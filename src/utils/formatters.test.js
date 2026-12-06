import {
  formatDifficulty,
  formatHashrate,
  formatPercentage,
  formatPower,
  formatTemperature,
  safeDivide,
  timeAgo,
} from './formatters';

describe('formatHashrate (entrada en TH/s)', () => {
  it.each([
    [0, '0 H/s'],
    [NaN, '0 H/s'],
    [95.5, '95.50 TH/s'],
    [1500, '1.50 PH/s'],
    [0.5, '500.00 GH/s'],
    [0.00005, '50.00 MH/s'],
  ])('%s → %s', (input, expected) => {
    expect(formatHashrate(input)).toBe(expected);
  });
});

describe('otros formatos', () => {
  it('porcentajes', () => {
    expect(formatPercentage(1.234)).toBe('1.23%');
    expect(formatPercentage(undefined)).toBe('0%');
  });

  it('dificultad', () => {
    expect(formatDifficulty(1.2e14)).toBe('120.00 T');
    expect(formatDifficulty(0)).toBe('0');
  });

  it('potencia', () => {
    expect(formatPower(850)).toBe('850 W');
    expect(formatPower(3250)).toBe('3.25 kW');
  });

  it('temperatura', () => {
    expect(formatTemperature(65)).toBe('65.0 °C');
    expect(formatTemperature(null)).toBe('-- °C');
  });

  it('safeDivide evita NaN e Infinity', () => {
    expect(safeDivide(10, 0)).toBe(0);
    expect(safeDivide(0, 0)).toBe(0);
    expect(safeDivide(10, 4)).toBe(2.5);
  });

  it('timeAgo', () => {
    const now = new Date('2026-01-10T12:00:00Z');
    expect(timeAgo(new Date('2026-01-10T09:00:00Z'), now)).toBe('3 horas');
    expect(timeAgo('2026-01-09T12:00:00Z', now)).toBe('1 día');
    expect(timeAgo('no-es-fecha', now)).toBe('--');
  });
});
