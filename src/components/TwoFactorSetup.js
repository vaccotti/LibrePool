import React, { useState, useEffect } from 'react';
import AppleStyleCard from './AppleStyleCard';
import AppleStyleButton from './AppleStyleButton';
import { generateTOTPSecret } from '../utils/security';

const TwoFactorSetup = ({ onComplete, onCancel }) => {
  const [secret, setSecret] = useState('');
  const [qrCode, setQrCode] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [step, setStep] = useState(1);
  const [error, setError] = useState('');
  
  useEffect(() => {
    // Generar secreto TOTP
    const newSecret = generateTOTPSecret();
    setSecret(newSecret);
    
    // Generar URL para QR
    const otpauth = `otpauth://totp/LibrePool:${encodeURIComponent('user@example.com')}?secret=${newSecret}&issuer=LibrePool`;
    
    // En producción usarías una librería para generar QR
    // Aquí simulamos la URL del QR
    setQrCode(`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(otpauth)}`);
  }, []);
  
  const handleVerify = () => {
    // En producción verificarías el código con la función verifyTOTP
    if (verificationCode.length === 6) {
      // Simulamos verificación exitosa
      if (verificationCode === '123456') { // En producción: verifyTOTP(verificationCode, secret)
        setStep(2);
      } else {
        setError('Código incorrecto. Inténtalo de nuevo.');
      }
    } else {
      setError('El código debe tener 6 dígitos.');
    }
  };
  
  const handleComplete = () => {
    onComplete(secret);
  };
  
  const containerStyle = {
    maxWidth: '500px',
    margin: '0 auto',
  };
  
  const inputStyle = {
    backgroundColor: '#F5F5F7',
    border: 'none',
    borderRadius: '8px',
    padding: '12px',
    fontSize: '16px',
    width: '100%',
    marginBottom: '20px',
  };
  
  const qrContainerStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: '20px',
  };
  
  const secretStyle = {
    fontFamily: 'monospace',
    backgroundColor: '#F5F5F7',
    padding: '10px',
    borderRadius: '8px',
    marginTop: '10px',
    marginBottom: '20px',
    wordBreak: 'break-all',
    textAlign: 'center',
  };
  
  const buttonContainerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '20px',
  };
  
  const errorStyle = {
    color: '#FF3B30',
    marginBottom: '15px',
  };
  
  const successIconStyle = {
    width: '80px',
    height: '80px',
    backgroundColor: '#34C759',
    borderRadius: '50%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    margin: '20px auto',
  };
  
  const checkmarkStyle = {
    color: 'white',
    fontSize: '40px',
  };
  
  if (step === 1) {
    return (
      <div style={containerStyle}>
        <AppleStyleCard title="Configurar Autenticación de Dos Factores">
          <p style={{ marginBottom: '20px' }}>
            Escanea el código QR con tu aplicación de autenticación (Google Authenticator, Authy, etc.) o ingresa el código secreto manualmente.
          </p>
          
          <div style={qrContainerStyle}>
            <img src={qrCode} alt="Código QR para 2FA" width="200" height="200" />
            <p style={{ marginTop: '10px', fontSize: '14px', color: '#86868B' }}>
              Código secreto:
            </p>
            <div style={secretStyle}>
              {secret}
            </div>
          </div>
          
          <p style={{ marginBottom: '10px' }}>
            Ingresa el código de verificación de tu aplicación:
          </p>
          
          {error && <p style={errorStyle}>{error}</p>}
          
          <input
            type="text"
            value={verificationCode}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, '').slice(0, 6);
              setVerificationCode(value);
              setError('');
            }}
            placeholder="Código de 6 dígitos"
            style={inputStyle}
          />
          
          <div style={buttonContainerStyle}>
            <AppleStyleButton primary={false} onClick={onCancel}>
              Cancelar
            </AppleStyleButton>
            <AppleStyleButton onClick={handleVerify}>
              Verificar
            </AppleStyleButton>
          </div>
        </AppleStyleCard>
      </div>
    );
  }
  
  return (
    <div style={containerStyle}>
      <AppleStyleCard title="Configuración Completada">
        <div style={successIconStyle}>
          <span style={checkmarkStyle}>✓</span>
        </div>
        
        <p style={{ textAlign: 'center', marginBottom: '20px' }}>
          ¡La autenticación de dos factores ha sido configurada correctamente!
        </p>
        
        <p style={{ textAlign: 'center', marginBottom: '20px', color: '#86868B' }}>
          A partir de ahora, necesitarás ingresar un código de verificación cada vez que inicies sesión.
        </p>
        
        <div style={{ textAlign: 'center' }}>
          <AppleStyleButton onClick={handleComplete}>
            Continuar
          </AppleStyleButton>
        </div>
      </AppleStyleCard>
    </div>
  );
};

export default TwoFactorSetup;