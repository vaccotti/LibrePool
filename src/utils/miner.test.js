import { buildStratumUser, toWorkerName } from './miner';

describe('nombres de worker', () => {
  it('normaliza nombres libres', () => {
    expect(toWorkerName('Minero Casa')).toBe('minero-casa');
    expect(toWorkerName('Rig GPU #01')).toBe('rig-gpu-01');
    expect(toWorkerName('Máquina Ñandú')).toBe('maquina-nandu');
    expect(toWorkerName('   ')).toBe('default');
  });

  it('arma el usuario Stratum', () => {
    expect(buildStratumUser('satoshi', 'Asic S9')).toBe('librepool.satoshi.asic-s9');
  });
});
