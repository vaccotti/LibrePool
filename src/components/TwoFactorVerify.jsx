import { useState } from 'react';
import AppleStyleCard from './AppleStyleCard';
import AppleStyleButton from './AppleStyleButton';
import { DEMO_2FA_CODE, DEMO_MODE } from '../config';
import { verifyTOTP } from '../utils/security';

const containerStyle = { maxWidth: '400px', margin: '80px auto 0', padding: '0 20px' };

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

const errorStyle = { color: '#FF3B30', marginBottom: '15px', textAlign: 'center' };

const buttonContainerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  marginTop: '20px',
};

/**
 * Pide el código 2FA. Si se pasa `secret`, se valida como TOTP real;
 * sin secreto (usuario demo) se acepta el código de demostración.
 */
const TwoFactorVerify = ({ secret, onVerify, onCancel }) => {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (code.length !== 6) {
      setError('El código debe tener 6 dígitos.');
      return;
    }

    setIsVerifying(true);
    setError('');

    const isValid = secret ? verifyTOTP(code, secret) : DEMO_MODE && code === DEMO_2FA_CODE;
    if (isValid) {
      onVerify(true);
    } else {
      setError('Código incorrecto. Inténtalo de nuevo.');
      setIsVerifying(false);
    }
  };

  return (
    <div style={containerStyle}>
      <AppleStyleCard title="Verificación de Dos Factores">
        <form onSubmit={handleSubmit}>
          <label
            htmlFor="totp-code"
            style={{ display: 'block', marginBottom: '20px', textAlign: 'center' }}
          >
            Ingresa el código de verificación de tu aplicación de autenticación.
          </label>

          {DEMO_MODE && !secret && (
            <p
              style={{
                marginBottom: '15px',
                textAlign: 'center',
                fontSize: '12px',
                color: '#86868B',
              }}
            >
              Modo demo: usa el código <strong>{DEMO_2FA_CODE}</strong>
            </p>
          )}

          {error && (
            <p role="alert" style={errorStyle}>
              {error}
            </p>
          )}

          <input
            id="totp-code"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            value={code}
            onChange={(e) => {
              setCode(e.target.value.replace(/\D/g, '').slice(0, 6));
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
            <AppleStyleButton type="submit" disabled={isVerifying}>
              {isVerifying ? 'Verificando...' : 'Verificar'}
            </AppleStyleButton>
          </div>
        </form>
      </AppleStyleCard>
    </div>
  );
};

export default TwoFactorVerify;
