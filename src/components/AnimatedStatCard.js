import React from 'react';
import ViabtcStyleCard from './ViabtcStyleCard';

const AnimatedStatCard = ({ label, value, color = '#1890ff' }) => {
  const cardStyle = {
    backgroundColor: '#fff',
    borderRadius: '4px',
    padding: '16px',
    border: '1px solid #d9d9d9',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    cursor: 'pointer',
  };

  const statLabelStyle = {
    fontSize: '12px',
    color: '#666',
    marginBottom: '4px',
  };

  const statValueStyle = {
    fontSize: '20px',
    fontWeight: '500',
    color: color, // Usar color dinámico
    transition: 'color 0.3s ease',
  };
  
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <div 
      style={{
        ...cardStyle,
        transform: isHovered ? 'translateY(-5px)' : 'translateY(0)',
        boxShadow: isHovered ? '0 4px 12px rgba(0, 0, 0, 0.15)' : '0 2px 8px rgba(0, 0, 0, 0.09)',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={statLabelStyle}>{label}</div>
      <div style={statValueStyle}>{value}</div>
    </div>
  );
};

export default AnimatedStatCard;