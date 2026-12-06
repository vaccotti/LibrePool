import { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import AppleStyleCard from './AppleStyleCard';
import AppleStyleButton from './AppleStyleButton';
import { buildOtpauthUri, generateTOTPSecret, verifyTOTP } from '../utils/security';

const containerStyle = { maxWidth: '500px', margin: '0 auto' };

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

const errorStyle = { color: '#FF3B30', marginBottom: '15px' };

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

const TwoFactorSetup = ({ accountName = 'usuario', onComplete, onCancel }) => {
  // El secreto se genera una sola vez por montaje y nunca sale del navegador.
  const secret = useMemo(() => generateTOTPSecret(), []);
  const [qrCode, setQrCode] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [step, setStep] = useState(1);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    // El QR se genera localmente: no se envía el secreto a servicios de terceros.
    QRCode.toDataURL(buildOtpauthUri(secret, accountName), { width: 200, margin: 1 })
      .then((url) => !cancelled && setQrCode(url))
      .catch(() => !cancelled && setError('No se pudo generar el código QR.'));
    return () => {
      cancelled = true;
    };
  }, [secret, accountName]);

  const handleVerify = () => {
    if (verificationCode.length !== 6) {
      setError('El código debe tener 6 dígitos.');
      return;
    }
    if (verifyTOTP(verificationCode, secret)) {
      setStep(2);
    } else {
      setError('Código incorrecto. Inténtalo de nuevo.');
    }
  };

  if (step === 1) {
    return (
      <div style={containerStyle}>
        <AppleStyleCard title="Configurar Autenticación de Dos Factores">
          <p style={{ marginBottom: '20px' }}>
            Escanea el código QR con tu aplicación de autenticación (Google Authenticator, Authy,
            etc.) o ingresa el código secreto manualmente.
          </p>

          <div style={qrContainerStyle}>
            {qrCode && <img src={qrCode} alt="Código QR para 2FA" width="200" height="200" />}
            <p style={{ marginTop: '10px', fontSize: '14px', color: '#86868B' }}>Código secreto:</p>
            <div style={secretStyle}>{secret}</div>
          </div>

          <label htmlFor="totp-setup-code" style={{ display: 'block', marginBottom: '10px' }}>
            Ingresa el código de verificación de tu aplicación:
          </label>

          {error && (
            <p role="alert" style={errorStyle}>
              {error}
            </p>
          )}

          <input
            id="totp-setup-code"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            value={verificationCode}
            onChange={(e) => {
              setVerificationCode(e.target.value.replace(/\D/g, '').slice(0, 6));
              setError('');
            }}
            placeholder="Código de 6 dígitos"
            style={inputStyle}
          />

          <div style={buttonContainerStyle}>
            <AppleStyleButton primary={false} onClick={onCancel}>
              Cancelar
            </AppleStyleButton>
            <AppleStyleButton onClick={handleVerify}>Verificar</AppleStyleButton>
          </div>
        </AppleStyleCard>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <AppleStyleCard title="Configuración Completada">
        <div style={successIconStyle}>
          <span style={{ color: 'white', fontSize: '40px' }}>✓</span>
        </div>

        <p style={{ textAlign: 'center', marginBottom: '20px' }}>
          ¡La autenticación de dos factores ha sido configurada correctamente!
        </p>

        <p style={{ textAlign: 'center', marginBottom: '20px', color: '#86868B' }}>
          A partir de ahora, necesitarás ingresar un código de verificación cada vez que inicies
          sesión.
        </p>

        <div style={{ textAlign: 'center' }}>
          <AppleStyleButton onClick={() => onComplete(secret)}>Continuar</AppleStyleButton>
        </div>
      </AppleStyleCard>
    </div>
  );
};

export default TwoFactorSetup;
