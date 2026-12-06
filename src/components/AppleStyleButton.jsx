import React from 'react';

const AppleStyleButton = ({
  children,
  primary = true,
  onClick,
  type = 'button',
  className = '',
  disabled = false,
}) => {
  const baseStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '12px 24px',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '500',
    transition: 'all 0.2s ease',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.6 : 1,
  };

  const primaryStyle = {
    ...baseStyle,
    backgroundColor: '#F7931A',
    color: '#FFFFFF',
  };

  const secondaryStyle = {
    ...baseStyle,
    backgroundColor: '#F5F5F7',
    color: '#1D1D1F',
    border: '1px solid #E5E5E5',
  };

  const hoverStyle = {
    transform: 'scale(1.02)',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
  };

  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <button
      type={type}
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

export default AppleStyleButton;
