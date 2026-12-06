import React from 'react';

const AppleStyleCard = ({ children, title, className = '' }) => {
  const cardStyle = {
    backgroundColor: '#FFFFFF',
    borderRadius: '16px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
    padding: '24px',
    marginBottom: '20px',
    transition: 'all 0.3s ease',
  };

  const titleStyle = {
    fontSize: '18px',
    fontWeight: '600',
    marginBottom: '16px',
    color: '#1D1D1F',
  };

  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <div
      className={`apple-card ${className}`}
      style={{
        ...cardStyle,
        ...(isHovered
          ? { boxShadow: '0 6px 30px rgba(0, 0, 0, 0.08)', transform: 'translateY(-2px)' }
          : {}),
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {title && <h3 style={titleStyle}>{title}</h3>}
      {children}
    </div>
  );
};

export default AppleStyleCard;
