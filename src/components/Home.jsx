import { useEffect, useState } from 'react';
import { LINKS, STRATUM_BACKUP_URL, STRATUM_URL } from '../config';
import { getNetworkOverview } from '../utils/mempoolApi';
import './Home.css';

const number = new Intl.NumberFormat('es-PY', { maximumFractionDigits: 1 });
const worker = 'librepool.<usuario>.<minero>';
const settings = [
  ['URL principal', STRATUM_URL],
  ['URL de respaldo', STRATUM_BACKUP_URL],
  ['Worker', worker],
  ['Contraseña', 'x'],
];

function MiningAnimation() {
  return (
    <figure className="mining-figure" aria-hidden="true">
      <div className="figure-label">
        <span>SHA-256</span>
        <span>PRUEBA DE TRABAJO</span>
      </div>
      <div className="mining-grid">
        <div className="mining-signal" />
        <div className="mining-orbit mining-orbit-outer" />
        <div className="mining-orbit mining-orbit-inner" />
        <div className="mining-block">₿</div>
      </div>
      <figcaption>
        <span>NONCE → HASH → BLOQUE</span>
        <span>ANIMACIÓN</span>
      </figcaption>
    </figure>
  );
}

function NetworkStats() {
  const [overview, setOverview] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      const result = await getNetworkOverview({ signal: controller.signal });
      if (!controller.signal.aborted) setOverview(result);
    };
    load();
    const interval = window.setInterval(load, 60000);
    return () => {
      controller.abort();
      window.clearInterval(interval);
    };
  }, []);

  const stats = [
    ['Último bloque', overview?.latestBlock?.height, '#', ''],
    ['Hashrate estimado', overview?.hashrate, '', ' EH/s'],
    ['Dificultad', overview?.difficulty == null ? null : overview.difficulty / 1e12, '', ' T'],
  ];

  return (
    <section className="network-section" id="red" aria-labelledby="network-title">
      <div className="section-heading">
        <h2 id="network-title">Red Bitcoin</h2>
        <span>Fuente · mempool.space</span>
      </div>
      <dl className="network-stats">
        {stats.map(([label, value, prefix, unit]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              {value == null
                ? overview
                  ? 'Sin datos'
                  : 'Cargando…'
                : prefix + number.format(value) + unit}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function MinerSettings() {
  const [status, setStatus] = useState('');

  const copy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus(label + ' copiada.');
    } catch {
      setStatus('Seleccioná y copiá la URL manualmente.');
    }
  };

  return (
    <section className="connect-section" id="conectar" aria-labelledby="connect-title">
      <div>
        <p className="eyebrow">CONFIGURACIÓN STRATUM</p>
        <h2 id="connect-title">Conectá tu minero.</h2>
        <p>
          Usá estos valores en la sección de pools de tu equipo. Reemplazá los campos del worker por
          tu usuario y el nombre del minero.
        </p>
        <p className="connection-note">
          Verificá el host y los puertos con el operador antes de conectar un equipo.
        </p>
        <a className="text-link" href={LINKS.repository + '/blob/main/docs/conectar-minero.md'}>
          Guía por equipo ↗
        </a>
      </div>
      <div className="settings-panel">
        <dl>
          {settings.map(([label, value], index) => (
            <div className="setting" key={label}>
              <dt>{label}</dt>
              <dd>
                <code>{value}</code>
                {index < 2 && (
                  <button
                    type="button"
                    aria-label={'Copiar ' + label}
                    onClick={() => copy(label, value)}
                  >
                    Copiar
                  </button>
                )}
              </dd>
            </div>
          ))}
        </dl>
        <p className="copy-status" role="status">
          {status}
        </p>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="pool-home">
      <header className="pool-header pool-wrap">
        <a className="pool-brand" href="#">
          <span aria-hidden="true">₿</span> LibrePool
        </a>
        <nav aria-label="Navegación principal">
          <a href="#red">Red Bitcoin</a>
          <a href="#conectar">Conectar</a>
          <a className="demo-link" href="#demo">
            Panel demo ↗
          </a>
        </nav>
      </header>
      <main className="pool-wrap">
        <section className="pool-hero">
          <div>
            <p className="eyebrow">THEHOMEMINING.CLUB</p>
            <h1>
              Miná Bitcoin
              <br />
              <em>desde casa.</em>
            </h1>
            <p className="hero-description">
              Pool SOLO de código abierto, con 0% de comisión. Si tu equipo encuentra un bloque
              válido, la recompensa es tuya.
            </p>
            <div className="hero-actions">
              <a className="pool-cta" href="#conectar">
                Conectar mi minero <span aria-hidden="true">↓</span>
              </a>
              <a className="text-link" href={LINKS.repository}>
                Ver código ↗
              </a>
            </div>
          </div>
          <MiningAnimation />
        </section>
        <NetworkStats />
        <MinerSettings />
      </main>
      <footer className="pool-footer pool-wrap">
        <span>LibrePool · thehomemining.club</span>
        <a href={LINKS.repository + '/blob/main/LICENSE'}>GNU AGPL v3.0 o posterior ↗</a>
      </footer>
    </div>
  );
}
