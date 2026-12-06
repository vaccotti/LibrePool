import { useState, useEffect } from 'react';
import MinerConnection from './MinerConnection';
import MiningStats from './MiningStats';
import UserProfileMenu from './UserProfileMenu';
import {
  generateMockMinerData,
  generateMockStats,
  generateMockChartData,
} from '../utils/mockDataGenerator';
import ConnectionInstructions from './ConnectionInstructions';
import { LOGO_URL } from '../config';

const MinerDashboard = ({ username }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [miners, setMiners] = useState([]);
  const [stats, setStats] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [userHover, setUserHover] = useState(false);

  // Datos simulados del usuario
  const user = {
    name: username || 'Usuario',
    email: username ? `${username}@example.com` : '',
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

  return (
    <div style={containerStyle}>
      <header style={headerStyle}>
        <div style={logoContainerStyle}>
          <img src={LOGO_URL} alt="LibrePool Logo" style={logoImageStyle} />
          <h1 style={logoTextStyle}>
            <span style={{ color: '#F7931A' }}>Libre</span>Pool
          </h1>
        </div>
        <button
          type="button"
          aria-label="Abrir menú de perfil"
          style={{
            ...userStyle,
            backgroundColor: userHover ? '#f0f2f5' : 'transparent',
          }}
          onClick={() => setShowProfileMenu(true)}
          onMouseEnter={() => setUserHover(true)}
          onMouseLeave={() => setUserHover(false)}
        >
          <div style={userAvatarStyle}>{user.name[0].toUpperCase()}</div>
          <span style={{ color: '#333' }}>{user.name}</span>
        </button>
      </header>

      <nav style={tabsStyle}>
        <button
          type="button"
          style={activeTab === 'dashboard' ? activeTabStyle : inactiveTabStyle}
          onClick={() => setActiveTab('dashboard')}
        >
          Dashboard
        </button>
        <button
          type="button"
          style={activeTab === 'miners' ? activeTabStyle : inactiveTabStyle}
          onClick={() => setActiveTab('miners')}
        >
          Mis Mineros
        </button>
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
              <ConnectionInstructions username={username} />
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
