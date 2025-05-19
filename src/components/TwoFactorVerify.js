import React, { useState } from 'react';
import AppleStyleCard from './AppleStyleCard';
import AppleStyleButton from './AppleStyleButton';

const TwoFactorVerify = ({ onVerify, onCancel }) => {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  
  const handleVerify = () => {
    if (code.length !== 6) {
      setError('El código debe tener 6 dígitos.');
      return;
    }
    
    setIsVerifying(true);
    setError('');
    
    // Simulación de verificación
    setTimeout(() => {
      // En producción: verificar con verifyTOTP
      if (code === '123456') {
        onVerify(true);
      } else {
        setError('Código incorrecto. Inténtalo de nuevo.');
        setIsVerifying(false);
      }
    }, 1000);
  };
  
  const containerStyle = {
    maxWidth: '400px',
    margin: '0 auto',
  };
  
  const inputStyle = {
    backgroundColor: '#F5F5F7',
    border: 'none',
    borderRadius: '8px',
    padding: '12px',
    fontSize: '24px',
    width: '100%',
    marginBottom: '20px',
    textAlign: 'center',
    letterSpacing: '8px',
  };
  
  const errorStyle = {
    color: '#FF3B30',
    marginBottom: '15px',
    textAlign: 'center',
  };
  
  const buttonContainerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '20px',
  };
  
  return (
    <div style={containerStyle}>
      <AppleStyleCard title="Verificación de Dos Factores">
        <p style={{ marginBottom: '20px', textAlign: 'center' }}>
          Ingresa el código de verificación de tu aplicación de autenticación.
        </p>
        
        {error && <p style={errorStyle}>{error}</p>}
        
        <input
          type="text"
          value={code}
          onChange={(e) => {
            const value = e.target.value.replace(/\D/g, '').slice(0, 6);
            setCode(value);
            setError('');
          }}
          placeholder="------"
          style={inputStyle}
          autoFocus
        />
        
        <div style={buttonContainerStyle}>
          <AppleStyleButton primary={false} onClick={onCancel} disabled={isVerifying}>
            Cancelar
          </AppleStyleButton>
          <AppleStyleButton onClick={handleVerify} disabled={isVerifying}>
            {isVerifying ? 'Verificando...' : 'Verificar'}
          </AppleStyleButton>
        </div>
      </AppleStyleCard>
    </div>
  );
};

export default TwoFactorVerify;