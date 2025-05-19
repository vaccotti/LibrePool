import React, { useState } from 'react';
import ViabtcStyleCard from './ViabtcStyleCard';

const AnimatedCard = ({ children, title, className = '', style = {} }) => {
  const [isHovered, setIsHovered] = useState(false);

  const cardStyle = {
    backgroundColor: '#fff',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.09)',
    padding: '24px',
    marginBottom: '20px',
    transition: 'all 0.3s ease', // Transición suave
    transform: isHovered ? 'translateY(-5px)' : 'translateY(0)', // Efecto hover
    ...style,
  };

  const titleStyle = {
    fontSize: '16px',
    fontWeight: '500',
    marginBottom: '16px',
    color: '#333',
    borderBottom: '1px solid #f0f0f0',
    paddingBottom: '12px',
  };

  return (
    <div 
      className={`viabtc-card ${className}`} 
      style={cardStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {title && <h3 style={titleStyle}>{title}</h3>}
      {children}
    </div>
  );
};

export default AnimatedCard;