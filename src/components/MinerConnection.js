import React, { useState } from 'react';
import ViabtcStyleCard from './ViabtcStyleCard';
import ViabtcStyleButton from './ViabtcStyleButton';
import { addMiner } from '../utils/database';
import { formatHashrate, formatTemperature, formatPower } from '../utils/formatters';

const MinerConnection = ({ username, miners = [] }) => {
  const [minerName, setMinerName] = useState('');
  const [minerType, setMinerType] = useState('nerdminer');
  const [isAdding, setIsAdding] = useState(false);
  const [showConfig, setShowConfig] = useState(false);

  const stratumUser = `librepool.${username}.${minerName.replace(/\s+/g, '-').toLowerCase() || 'default'}`;

  const handleAddMiner = async () => {
    if (!minerName) return;
    
    setIsAdding(true);
    
    try {
      // Simulación de agregar minero a la base de datos
      await addMiner({
        name: minerName,
        type: minerType,
        user_id: 1 // En producción, usarías el ID real del usuario
      });
      
      setShowConfig(true);
      // En una app real, actualizarías la lista de mineros después de agregar
    } catch (error) {
      console.error('Error adding miner:', error);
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
  
  const instructionsStyle = {
    fontSize: '14px',
    lineHeight: '1.6',
    color: '#333',
  };
  
  const codeBlockStyle = {
    backgroundColor: '#f0f2f5',
    borderRadius: '4px',
    padding: '10px',
    fontFamily: 'monospace',
    overflowX: 'auto',
    marginTop: '10px',
    marginBottom: '15px',
  };
  
  const highlightStyle = {
    color: '#F7931A',
    fontWeight: 'bold',
  };

  return (
    <div style={containerStyle}>
      <ViabtcStyleCard title="Conectar Nuevo Minero">
        <div style={formGridStyle}>
          <div style={inputGroupStyle}>
            <label style={labelStyle}>Tipo de Minero</label>
            <select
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
            <label style={labelStyle}>Nombre del Minero</label>
            <input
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
            disabled={!minerName || isAdding}
            style={{ width: '100%' }}
          >
            {isAdding ? 'Agregando...' : 'Agregar Minero'}
          </ViabtcStyleButton>
        </div>

        {showConfig && (
          <div style={configBoxStyle}>
            <h4 style={{ fontSize: '14px', marginBottom: '10px', color: '#333' }}>Configuración Stratum</h4>
            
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
              <span style={configValueStyle}>3333</span>
            </div>
            
            <div style={{ ...configItemStyle, borderBottom: 'none' }}>
              <span style={configLabelStyle}>Puerto Secundario:</span>
              <span style={configValueStyle}>5555</span>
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
                    {formatHashrate(miner.hashrate)} | {formatTemperature(miner.temperature)} | {formatPower(miner.power)}
                  </div>
                </div>
                <div style={minerStatusStyle(miner.status)}>
                  {miner.status === 'active' ? 'Activo' : 
                   miner.status === 'warning' ? 'Advertencia' : 'Error'}
                </div>
              </div>
            ))}
          </div>
        )}
      </ViabtcStyleCard>
      
      <ViabtcStyleCard title="Instrucciones de Conexión">
        <div style={instructionsStyle}>
          <p style={{ marginBottom: '15px' }}>
            Para conectar tu minero a LibrePool, utiliza la siguiente información en la configuración de tu dispositivo:
          </p>
          
          <p style={{ marginBottom: '10px' }}>
            <span style={highlightStyle}>URL del Pool (Stratum):</span>
          </p>
          <div style={codeBlockStyle}>
            <code>stratum+tcp://pool.librepool.org:3333</code> (Puerto Principal)
            <br />
            <code>stratum+tcp://pool.librepool.org:5555</code> (Puerto Secundario/Respaldo)
          </div>
          
          <p style={{ marginBottom: '10px' }}>
            <span style={highlightStyle}>Usuario (Worker Name):</span>
          </p>
          <p style={{ marginBottom: '15px' }}>
            Tu nombre de usuario es único y sigue el formato:
          </p>
          <div style={codeBlockStyle}>
            <code>librepool.<span style={highlightStyle}>{username}</span>.<span style={highlightStyle}>[nombre_de_tu_máquina]</span></code>
          </div>
          <p style={{ marginBottom: '15px' }}>
            Reemplaza <span style={highlightStyle}>[nombre_de_tu_máquina]</span> por un nombre que identifique a tu minero (ej: minero-casa, asic-s9, rig-gpu-01).
          </p>
          
          <p style={{ marginBottom: '10px' }}>
            <span style={highlightStyle}>Contraseña (Password):</span>
          </p>
          <p style={{ marginBottom: '15px' }}>
            Puedes usar cualquier contraseña, pero por convención se utiliza:
          </p>
          <div style={codeBlockStyle}>
            <code>x</code>
          </div>
          
          <p style={{ marginBottom: '10px' }}>
            <span style={highlightStyle}>Ejemplo de Configuración (Antminer):</span>
          </p>
          <div style={codeBlockStyle}>
            <code>
              Pool 1: stratum+tcp://pool.librepool.org:3333<br />
              Worker: librepool.{username}.AntminerS9<br />
              Password: x<br />
              <br />
              Pool 2: stratum+tcp://pool.librepool.org:5555<br />
              Worker: librepool.{username}.AntminerS9<br />
              Password: x
            </code>
          </div>
          
          <p style={{ marginBottom: '10px' }}>
            <span style={highlightStyle}>Ejemplo de Configuración (NerdMiner):</span>
          </p>
          <div style={codeBlockStyle}>
            <code>
              "pool_url": "pool.librepool.org",<br />
              "pool_port": "3333",<br />
              "pool_user": "librepool.{username}.NerdMiner",<br />
              "pool_pass": "x"
            </code>
          </div>
          
          <p>
            Si tienes dudas, consulta las guías específicas para tu tipo de minero.
          </p>
        </div>
      </ViabtcStyleCard>

      <ViabtcStyleCard title="Guías de Conexión">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '15px' }}>
          <a 
            href="#" 
            style={guideLinkStyle}
          >
            Configurar NerdMiner
          </a>
          <a 
            href="#" 
            style={guideLinkStyle}
          >
            Configurar ASIC
          </a>
          <a 
            href="#" 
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

// DONE