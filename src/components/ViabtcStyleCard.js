import React from 'react';

const ViabtcStyleCard = ({ children, title, className = '', style = {} }) => {
  const cardStyle = {
    backgroundColor: '#fff',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.09)',
    padding: '24px',
    marginBottom: '20px',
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
    <div className={`viabtc-card ${className}`} style={cardStyle}>
      {title && <h3 style={titleStyle}>{title}</h3>}
      {children}
    </div>
  );
};

export default ViabtcStyleCard;