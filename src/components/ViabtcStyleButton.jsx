import { useState } from 'react';

const ViabtcStyleButton = ({
  children,
  primary = true,
  onClick,
  type = 'button',
  className = '',
  disabled = false,
  style = {},
}) => {
  const [isHovered, setIsHovered] = useState(false);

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

  const variantStyle = primary
    ? { backgroundColor: '#1890ff', color: '#fff', border: 'none' }
    : { backgroundColor: '#fff', color: '#333', border: '1px solid #d9d9d9' };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={className}
      style={{
        ...baseStyle,
        ...variantStyle,
        ...(isHovered && !disabled ? { opacity: 0.9 } : {}),
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
    </button>
  );
};

export default ViabtcStyleButton;
