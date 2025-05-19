import React from 'react';

const ViabtcStyleButton = ({ children, primary = true, onClick, className = '', disabled = false, style = {} }) => {
  const baseStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '8px 16px',
    borderRadius: '4px',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'all 0.2s ease',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.6 : 1,
    ...style,
  };

  const primaryStyle = {
    ...baseStyle,
    backgroundColor: '#1890ff',
    color: '#fff',
  };

  const secondaryStyle = {
    ...baseStyle,
    backgroundColor: '#fff',
    color: '#333',
    border: '1px solid #d9d9d9',
  };

  const hoverStyle = {
    opacity: 0.9,
  };

  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={className}
      style={{
        ...(primary ? primaryStyle : secondaryStyle),
        ...(isHovered && !disabled ? hoverStyle : {}),
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
    </button>
  );
};

export default ViabtcStyleButton;