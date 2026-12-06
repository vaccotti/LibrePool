import { useState, useEffect } from 'react';
import ViabtcStyleCard from './ViabtcStyleCard';
import AnimatedChart from './AnimatedChart'; // Usar AnimatedChart
import AnimatedStatCard from './AnimatedStatCard'; // Usar AnimatedStatCard
import {
  formatHashrate,
  formatPercentage,
  formatDifficulty,
  formatPower,
  formatTemperature,
  formatUsd,
  safeDivide,
  timeAgo,
} from '../utils/formatters';
import { getNetworkOverview } from '../utils/mempoolApi';

const MiningStats = ({ stats, miners = [], chartData = [] }) => {
  const [bitcoinPrice, setBitcoinPrice] = useState(null);
  const [networkDifficulty, setNetworkDifficulty] = useState(null);
  const [networkHashrate, setNetworkHashrate] = useState(null);
  const [latestBlock, setLatestBlock] = useState(null);
  const [networkError, setNetworkError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    const fetchMempoolData = async () => {
      const overview = await getNetworkOverview({ signal: controller.signal });
      if (controller.signal.aborted) return;
      setBitcoinPrice(overview.price);
      setNetworkDifficulty(overview.difficulty);
      setNetworkHashrate(overview.hashrate);
      setLatestBlock(overview.latestBlock);
      setNetworkError(Object.values(overview).every((value) => value === null));
    };

    fetchMempoolData();

    // Actualizar datos de Mempool cada 60 segundos
    const interval = setInterval(fetchMempoolData, 60000);
    return () => {
      controller.abort();
      clearInterval(interval);
    };
  }, []);

  const statsCardsStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '15px',
    marginBottom: '20px',
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '20px',
    marginTop: '20px',
  };

  const infoItemStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '10px 0',
    borderBottom: '1px solid #f0f0f0',
    fontSize: '14px',
  };

  const infoLabelStyle = {
    color: '#666',
  };

  const infoValueStyle = {
    fontWeight: '500',
    color: '#333',
  };

  // Calcular estadísticas del pool
  const totalHashrate = miners.reduce((sum, miner) => sum + miner.hashrate, 0);
  const activeMiners = miners.filter((miner) => miner.status === 'active').length;
  const totalPower = miners.reduce((sum, miner) => sum + miner.power, 0);
  const avgTemperature = miners.length
    ? miners.reduce((sum, miner) => sum + miner.temperature, 0) / miners.length
    : 0;
  const placeholder = networkError ? 'No disponible' : 'Cargando...';

  return (
    <div>
      <div style={statsCardsStyle}>
        <AnimatedStatCard
          label="Hashrate Total (Pool)"
          value={formatHashrate(totalHashrate)}
          color="#1890ff"
        />

        <AnimatedStatCard
          label="Tasa de Rechazo"
          value={formatPercentage(stats?.rejection_rate || 0)}
          color="#ff4d4f"
        />

        <AnimatedStatCard label="Mineros Activos" value={activeMiners} color="#52c41a" />

        <AnimatedStatCard label="Consumo Total" value={formatPower(totalPower)} color="#faad14" />
      </div>

      {/* Estadísticas de la Red Bitcoin */}
      <ViabtcStyleCard title="Estadísticas de la Red Bitcoin">
        <div style={statsCardsStyle}>
          <AnimatedStatCard
            label="Precio BTC (USD)"
            value={bitcoinPrice ? formatUsd(bitcoinPrice) : placeholder}
            color="#F7931A"
          />

          <AnimatedStatCard
            label="Dificultad de Red"
            value={networkDifficulty ? formatDifficulty(networkDifficulty) : placeholder}
            color="#333"
          />

          <AnimatedStatCard
            label="Hashrate de Red"
            value={networkHashrate ? `${networkHashrate.toFixed(2)} EH/s` : placeholder}
            color="#1890ff"
          />

          <AnimatedStatCard
            label="Último Bloque"
            value={latestBlock ? latestBlock.height.toLocaleString('es') : placeholder}
            color="#52c41a"
          />
        </div>
      </ViabtcStyleCard>

      <ViabtcStyleCard title="Rendimiento (Últimas 24h)">
        <AnimatedChart
          data={chartData.map((d) => ({ time: d.time, value: d.hashrate }))}
          color="#1890ff"
          yLabel="Hashrate (TH/s)"
          height={250}
          valueFormatter={formatHashrate}
        />
      </ViabtcStyleCard>

      <div style={gridStyle}>
        <ViabtcStyleCard title="Probabilidad de Bloque (Pool)">
          <AnimatedChart
            data={chartData.map((d) => ({ time: d.time, value: d.efficiency }))} // Usamos eficiencia como proxy para probabilidad en mock
            color="#52c41a"
            yLabel="Eficiencia (%)"
            height={200}
            valueFormatter={formatPercentage}
          />
        </ViabtcStyleCard>

        <ViabtcStyleCard title="Estadísticas de Bloques (Pool)">
          <div>
            <div style={infoItemStyle}>
              <span style={infoLabelStyle}>Bloques Encontrados</span>
              <span style={infoValueStyle}>{stats?.found_blocks || 0}</span>
            </div>

            <div style={infoItemStyle}>
              <span style={infoLabelStyle}>Último Bloque Encontrado</span>
              <span style={infoValueStyle}>
                {stats?.last_block_time ? `hace ${timeAgo(stats.last_block_time)}` : 'N/A'}
              </span>
            </div>

            <div style={{ ...infoItemStyle, borderBottom: 'none' }}>
              <span style={infoLabelStyle}>Probabilidad Actual (Pool)</span>
              <span style={infoValueStyle}>{formatPercentage(stats?.probability || 0)}</span>
            </div>
          </div>
        </ViabtcStyleCard>
      </div>

      <div style={gridStyle}>
        <ViabtcStyleCard title="Consumo Eléctrico y Temperatura">
          <div>
            <div style={infoItemStyle}>
              <span style={infoLabelStyle}>Consumo Total</span>
              <span style={infoValueStyle}>{formatPower(totalPower)}</span>
            </div>

            <div style={infoItemStyle}>
              <span style={infoLabelStyle}>Consumo por TH/s</span>
              <span style={infoValueStyle}>
                {safeDivide(totalPower, totalHashrate).toFixed(2)} W/TH
              </span>
            </div>

            <div style={{ ...infoItemStyle, borderBottom: 'none' }}>
              <span style={infoLabelStyle}>Temperatura Promedio</span>
              <span style={infoValueStyle}>{formatTemperature(avgTemperature)}</span>
            </div>
          </div>
        </ViabtcStyleCard>

        <ViabtcStyleCard title="Estadísticas de Shares">
          <div>
            <div style={infoItemStyle}>
              <span style={infoLabelStyle}>Eficiencia de Shares</span>
              <span style={infoValueStyle}>
                {formatPercentage(chartData[chartData.length - 1]?.efficiency || 0)}
              </span>
            </div>

            <div style={infoItemStyle}>
              <span style={infoLabelStyle}>Shares Válidos (24h)</span>
              <span style={infoValueStyle}>12,450</span> {/* Datos simulados */}
            </div>

            <div style={{ ...infoItemStyle, borderBottom: 'none' }}>
              <span style={infoLabelStyle}>Shares Rechazados (24h)</span>
              <span style={infoValueStyle}>150</span> {/* Datos simulados */}
            </div>
          </div>
        </ViabtcStyleCard>
      </div>
    </div>
  );
};

export default MiningStats;

// DONE
