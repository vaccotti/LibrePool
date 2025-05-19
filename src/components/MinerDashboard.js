import React, { useState, useEffect } from 'react';
import MinerConnection from './MinerConnection';
import MiningStats from './MiningStats';
import UserProfileMenu from './UserProfileMenu';
import { generateMockMinerData, generateMockStats, generateMockChartData } from '../utils/mockDataGenerator';
import ViabtcStyleButton from './ViabtcStyleButton';
import ViabtcStyleCard from './ViabtcStyleCard'; // Importar ViabtcStyleCard

const MinerDashboard = ({ username }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [miners, setMiners] = useState([]);
  const [stats, setStats] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  
  // Datos simulados del usuario
  const user = {
    name: username || 'Usuario',
    email: `${username}@example.com`,
    avatar: null,
    has2FA: true,
  };

  useEffect(() => {
    const fetchData = () => {
      // Simular carga de datos
      setLoading(true);
      setTimeout(() => {
        const mockMiners = generateMockMinerData(Math.floor(Math.random() * 5) + 3); // 3-7 mineros
        const mockStats = generateMockStats(mockMiners);
        const mockChartData = generateMockChartData(24);
        
        setMiners(mockMiners);
        setStats(mockStats);
        setChartData(mockChartData);
        setLoading(false);
      }, 800); // Simular tiempo de carga
    };
    
    fetchData();
    
    // Actualizar datos simulados cada 30 segundos
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);
  
  const handleLogout = () => {
    // En producción: limpiar sesión, tokens, etc.
    window.location.reload();
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px',
  };

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
    padding: '15px 0',
    borderBottom: '1px solid #f0f0f0',
  };

  const logoContainerStyle = {
    display: 'flex',
    alignItems: 'center',
  };
  
  const logoImageStyle = {
    width: '40px',
    height: '40px',
    marginRight: '10px',
    objectFit: 'contain',
  };

  const logoTextStyle = {
    fontSize: '20px',
    fontWeight: '500',
    color: '#333',
  };

  const userStyle = {
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer',
    padding: '5px 10px',
    borderRadius: '4px',
    transition: 'background-color 0.2s ease',
  };
  
  const userAvatarStyle = {
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    backgroundColor: '#f0f2f5',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: '8px',
    fontSize: '12px',
    color: '#666',
    fontWeight: '500',
  };

  const tabsStyle = {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px',
  };

  const tabStyle = {
    padding: '8px 15px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'all 0.2s ease',
  };

  const activeTabStyle = {
    ...tabStyle,
    backgroundColor: '#fff',
    color: '#1890ff',
    borderBottom: '2px solid #1890ff',
    marginBottom: '-1px', // Para que la línea no se vea doble
  };

  const inactiveTabStyle = {
    ...tabStyle,
    backgroundColor: 'transparent',
    color: '#666',
  };
  
  const [userHover, setUserHover] = useState(false);
  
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
      <header style={headerStyle}>
        <div style={logoContainerStyle}>
          <img 
            src="https://4tsix0yujj.ufs.sh/f/2vMRHqOYUHc0TYRR4v5OC5NA8gnBVpXH1xYGvSUuPebwsFoR" 
            alt="LibrePool Logo" 
            style={logoImageStyle} 
          />
          <h1 style={logoTextStyle}>
            <span style={{ color: '#F7931A' }}>Libre</span>Pool
          </h1>
        </div>
        <div 
          style={{
            ...userStyle,
            backgroundColor: userHover ? '#f0f2f5' : 'transparent',
          }}
          onClick={() => setShowProfileMenu(true)}
          onMouseEnter={() => setUserHover(true)}
          onMouseLeave={() => setUserHover(false)}
        >
          <div style={userAvatarStyle}>
            {user.name[0].toUpperCase()}
          </div>
          <span style={{ color: '#333' }}>{user.name}</span>
        </div>
      </header>

      <nav style={tabsStyle}>
        <div
          style={activeTab === 'dashboard' ? activeTabStyle : inactiveTabStyle}
          onClick={() => setActiveTab('dashboard')}
        >
          Dashboard
        </div>
        <div
          style={activeTab === 'miners' ? activeTabStyle : inactiveTabStyle}
          onClick={() => setActiveTab('miners')}
        >
          Mis Mineros
        </div>
      </nav>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
          <p>Cargando datos...</p>
        </div>
      ) : (
        <>
          {activeTab === 'dashboard' && (
            <>
              <MiningStats stats={stats} miners={miners} chartData={chartData} />
              {/* Tutorial de conexión duplicado en el Dashboard */}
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
            </>
          )}
          {activeTab === 'miners' && <MinerConnection username={username} miners={miners} />}
        </>
      )}
      
      {showProfileMenu && (
        <UserProfileMenu 
          user={user}
          onClose={() => setShowProfileMenu(false)}
          onLogout={handleLogout}
        />
      )}
    </div>
  );
};

export default MinerDashboard;

// DONE