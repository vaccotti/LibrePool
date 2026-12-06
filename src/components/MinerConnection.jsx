import { useState } from 'react';
import ViabtcStyleCard from './ViabtcStyleCard';
import ViabtcStyleButton from './ViabtcStyleButton';
import { addMiner } from '../utils/database';
import { formatHashrate, formatTemperature, formatPower } from '../utils/formatters';
import { buildStratumUser } from '../utils/miner';
import { STRATUM_PORT, STRATUM_BACKUP_PORT, LINKS } from '../config';
import ConnectionInstructions from './ConnectionInstructions';

const MinerConnection = ({ username, miners = [] }) => {
  const [minerName, setMinerName] = useState('');
  const [minerType, setMinerType] = useState('nerdminer');
  const [isAdding, setIsAdding] = useState(false);
  const [showConfig, setShowConfig] = useState(false);

  const [addedMinerName, setAddedMinerName] = useState('');
  const [error, setError] = useState('');

  // Se fija al agregar, para que la configuración mostrada no cambie si se edita el campo después.
  const stratumUser = buildStratumUser(username, addedMinerName);

  const handleAddMiner = async () => {
    if (!minerName.trim()) return;

    setIsAdding(true);
    setError('');

    try {
      // Simulación de agregar minero a la base de datos
      await addMiner({
        name: minerName,
        type: minerType,
        user_id: username, // En producción, usar el ID real del usuario
      });

      setAddedMinerName(minerName);
      setShowConfig(true);
      // En una app real, actualizarías la lista de mineros después de agregar
    } catch (error) {
      setError(error.message || 'No se pudo agregar el minero.');
    } finally {
      setIsAdding(false);
    }
  };

  const containerStyle = {
    display: 'grid',
    gap: '20px',
  };

  const formGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '15px',
    marginBottom: '15px',
  };

  const inputGroupStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
  };

  const labelStyle = {
    fontSize: '12px',
    fontWeight: '500',
    color: '#666',
  };

  const inputStyle = {
    backgroundColor: '#fff',
    border: '1px solid #d9d9d9',
    borderRadius: '4px',
    padding: '8px 12px',
    fontSize: '14px',
    width: '100%',
  };

  const configBoxStyle = {
    backgroundColor: '#f0f2f5',
    borderRadius: '4px',
    padding: '15px',
    marginTop: '15px',
  };

  const configItemStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '8px 0',
    borderBottom: '1px solid #e8e8e8',
    fontSize: '14px',
  };

  const configLabelStyle = {
    fontWeight: '500',
    color: '#333',
  };

  const configValueStyle = {
    fontFamily: 'monospace',
    color: '#F7931A',
  };

  const minerCardStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 16px',
    borderRadius: '4px',
    backgroundColor: '#fff',
    border: '1px solid #d9d9d9',
    marginBottom: '10px',
  };

  const minerNameStyle = {
    fontWeight: '500',
    color: '#333',
  };

  const minerStatusStyle = (status) => ({
    padding: '2px 8px',
    borderRadius: '12px',
    fontSize: '11px',
    fontWeight: '500',
    backgroundColor: status === 'active' ? '#f6ffed' : status === 'warning' ? '#fffbe6' : '#fff1f0',
    color: status === 'active' ? '#52c41a' : status === 'warning' ? '#faad14' : '#ff4d4f',
    border: `1px solid ${status === 'active' ? '#b7eb8f' : status === 'warning' ? '#ffe58f' : '#ffa39e'}`,
  });

  const guideLinkStyle = {
    textDecoration: 'none',
    display: 'block',
    padding: '12px',
    backgroundColor: '#fff',
    borderRadius: '4px',
    color: '#333',
    fontWeight: '500',
    textAlign: 'center',
    border: '1px solid #d9d9d9',
    transition: 'all 0.2s ease',
  };

  return (
    <div style={containerStyle}>
      <ViabtcStyleCard title="Conectar Nuevo Minero">
        <div style={formGridStyle}>
          <div style={inputGroupStyle}>
            <label htmlFor="miner-type" style={labelStyle}>
              Tipo de Minero
            </label>
            <select
              id="miner-type"
              value={minerType}
              onChange={(e) => setMinerType(e.target.value)}
              style={inputStyle}
            >
              <option value="nerdminer">NerdMiner</option>
              <option value="asic">ASIC (Antminer, Whatsminer)</option>
              <option value="gpu">Rig GPU</option>
              <option value="other">Otro</option>
            </select>
          </div>

          <div style={inputGroupStyle}>
            <label htmlFor="miner-name" style={labelStyle}>
              Nombre del Minero
            </label>
            <input
              id="miner-name"
              type="text"
              value={minerName}
              onChange={(e) => setMinerName(e.target.value)}
              placeholder="Ej: minero-casa"
              style={inputStyle}
            />
          </div>
        </div>

        <div style={{ marginTop: '15px' }}>
          <ViabtcStyleButton
            onClick={handleAddMiner}
            disabled={!minerName.trim() || isAdding}
            style={{ width: '100%' }}
          >
            {isAdding ? 'Agregando...' : 'Agregar Minero'}
          </ViabtcStyleButton>
        </div>

        {error && (
          <p role="alert" style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '10px' }}>
            {error}
          </p>
        )}

        {showConfig && (
          <div style={configBoxStyle}>
            <h4 style={{ fontSize: '14px', marginBottom: '10px', color: '#333' }}>
              Configuración Stratum
            </h4>

            <div style={configItemStyle}>
              <span style={configLabelStyle}>Usuario:</span>
              <span style={configValueStyle}>{stratumUser}</span>
            </div>

            <div style={configItemStyle}>
              <span style={configLabelStyle}>Contraseña:</span>
              <span style={configValueStyle}>x</span>
            </div>

            <div style={configItemStyle}>
              <span style={configLabelStyle}>Puerto Principal:</span>
              <span style={configValueStyle}>{STRATUM_PORT}</span>
            </div>

            <div style={{ ...configItemStyle, borderBottom: 'none' }}>
              <span style={configLabelStyle}>Puerto Secundario:</span>
              <span style={configValueStyle}>{STRATUM_BACKUP_PORT}</span>
            </div>
          </div>
        )}
      </ViabtcStyleCard>

      <ViabtcStyleCard title="Mis Mineros">
        {miners.length === 0 ? (
          <p style={{ color: '#666', textAlign: 'center', padding: '20px 0' }}>
            No tienes mineros conectados aún.
          </p>
        ) : (
          <div>
            {miners.map((miner) => (
              <div key={miner.id} style={minerCardStyle}>
                <div>
                  <div style={minerNameStyle}>{miner.name}</div>
                  <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
                    {formatHashrate(miner.hashrate)} | {formatTemperature(miner.temperature)} |{' '}
                    {formatPower(miner.power)}
                  </div>
                </div>
                <div style={minerStatusStyle(miner.status)}>
                  {miner.status === 'active'
                    ? 'Activo'
                    : miner.status === 'warning'
                      ? 'Advertencia'
                      : 'Error'}
                </div>
              </div>
            ))}
          </div>
        )}
      </ViabtcStyleCard>

      <ConnectionInstructions username={username} />

      <ViabtcStyleCard title="Guías de Conexión">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '15px',
          }}
        >
          <a
            href={`${LINKS.repository}/blob/main/docs/conectar-minero.md`}
            target="_blank"
            rel="noopener noreferrer"
            style={guideLinkStyle}
          >
            Configurar NerdMiner
          </a>
          <a
            href={`${LINKS.repository}/blob/main/docs/conectar-minero.md`}
            target="_blank"
            rel="noopener noreferrer"
            style={guideLinkStyle}
          >
            Configurar ASIC
          </a>
          <a
            href={`${LINKS.repository}/blob/main/docs/conectar-minero.md`}
            target="_blank"
            rel="noopener noreferrer"
            style={guideLinkStyle}
          >
            Configurar Rig GPU
          </a>
        </div>
      </ViabtcStyleCard>
    </div>
  );
};

export default MinerConnection;
