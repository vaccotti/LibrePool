import React, { useState } from 'react';
import MinerDashboard from './MinerDashboard';
import ViabtcStyleButton from './ViabtcStyleButton';
import ViabtcStyleCard from './ViabtcStyleCard';
import TwoFactorVerify from './TwoFactorVerify';

const AuthGate = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState('login'); // login, register, forgot, 2fa, authenticated
  const [error, setError] = useState('');
  
  // Campos para registro
  const [registerData, setRegisterData] = useState({
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
  });
  
  // Simulación de usuario con 2FA habilitado
  const mockUser = {
    email: 'user@example.com',
    password: 'password',
    username: 'user',
    has2FA: true,
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    // Simulación de autenticación
    setTimeout(() => {
      // Verificar credenciales
      if (email === mockUser.email && password === mockUser.password) {
        setUsername(mockUser.username);
        
        // Si tiene 2FA, mostrar pantalla de verificación
        if (mockUser.has2FA) {
          setStep('2fa');
        } else {
          setIsAuthenticated(true);
          setStep('authenticated');
        }
      } else {
        setError('Credenciales incorrectas. Inténtalo de nuevo.');
      }
      
      setIsLoading(false);
    }, 800);
  };
  
  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    // Validar contraseñas
    if (registerData.password !== registerData.confirmPassword) {
      setError('Las contraseñas no coinciden');
      setIsLoading(false);
      return;
    }
    
    // Simulación de registro
    setTimeout(() => {
      // En producción: enviar datos al servidor
      console.log('Registrando usuario:', registerData);
      
      // Simular éxito y redirigir a login
      setStep('login');
      setEmail(registerData.email);
      setPassword('');
      setIsLoading(false);
      
      // Limpiar datos de registro
      setRegisterData({
        email: '',
        username: '',
        password: '',
        confirmPassword: '',
      });
    }, 1000);
  };
  
  const handleForgotPassword = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulación de envío de correo
    setTimeout(() => {
      alert(`Se ha enviado un enlace de recuperación a: ${email}`);
      setStep('login');
      setIsLoading(false);
    }, 1000);
  };
  
  const handleGoogleLogin = () => {
    setIsLoading(true);
    
    // Simulación de login con Google
    setTimeout(() => {
      setUsername('user');
      setIsAuthenticated(true);
      setStep('authenticated');
      setIsLoading(false);
    }, 1000);
  };
  
  const handle2FAVerify = (success) => {
    if (success) {
      setIsAuthenticated(true);
      setStep('authenticated');
    } else {
      setError('Código incorrecto. Inténtalo de nuevo.');
      setStep('login');
    }
  };
  
  const containerStyle = {
    maxWidth: '400px',
    margin: '80px auto',
    padding: '0 20px',
  };
  
  const formStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  };
  
  const inputGroupStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
  };
  
  const labelStyle = {
    fontSize: '12px',
    fontWeight: '500',
    color: '#666',
  };
  
  const logoContainerStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: '10px',
  };
  
  const logoStyle = {
    width: '120px',
    height: '120px',
    marginBottom: '0px', // Ajuste de separación a 0px para que esté pegado
    objectFit: 'contain',
  };
  
  const titleStyle = {
    fontSize: '24px',
    fontWeight: '500',
    color: '#333',
    textAlign: 'center',
  };
  
  const sloganStyle = {
    textAlign: 'center',
    color: '#666',
    fontSize: '14px',
    marginBottom: '20px',
    fontStyle: 'italic',
  };
  
  const errorStyle = {
    color: '#ff4d4f',
    marginBottom: '10px',
    fontSize: '12px',
  };
  
  const linkStyle = {
    color: '#1890ff',
    textAlign: 'center',
    fontSize: '12px',
    cursor: 'pointer',
    marginTop: '5px',
  };
  
  const orDividerStyle = {
    display: 'flex',
    alignItems: 'center',
    margin: '15px 0',
  };
  
  const dividerLineStyle = {
    flex: 1,
    height: '1px',
    backgroundColor: '#f0f0f0',
  };
  
  const dividerTextStyle = {
    padding: '0 15px',
    color: '#666',
    fontSize: '12px',
  };
  
  const googleButtonStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    border: '1px solid #d9d9d9',
    borderRadius: '4px',
    padding: '8px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    fontSize: '14px',
    color: '#333',
  };
  
  const googleIconStyle = {
    marginRight: '10px',
    width: '18px',
    height: '18px',
  };
  
  const footerTextStyle = {
    textAlign: 'center',
    color: '#666',
    fontSize: '12px',
    marginTop: '20px',
    lineHeight: '1.5',
  };
  
  const inputStyle = {
    backgroundColor: '#fff',
    border: '1px solid #d9d9d9',
    borderRadius: '4px',
    padding: '8px 12px',
    fontSize: '14px',
    width: '100%',
  };

  if (step === 'authenticated' && isAuthenticated) {
    return <MinerDashboard username={username} />;
  }
  
  if (step === '2fa') {
    return (
      <TwoFactorVerify 
        onVerify={handle2FAVerify}
        onCancel={() => setStep('login')}
      />
    );
  }
  
  return (
    <div style={containerStyle}>
      <div style={logoContainerStyle}>
        <img 
          src="https://4tsix0yujj.ufs.sh/f/2vMRHqOYUHc0TYRR4v5OC5NA8gnBVpXH1xYGvSUuPebwsFoR" 
          alt="LibrePool Logo" 
          style={logoStyle} 
        />
        <h1 style={titleStyle}>
          <span style={{ color: '#F7931A' }}>Libre</span>Pool
        </h1>
      </div>
      
      <div style={sloganStyle}>
        Minería Libre para mineros libres
      </div>
      
      <ViabtcStyleCard>
        {step === 'login' && (
          <form onSubmit={handleLoginSubmit} style={formStyle}>
            {error && <div style={errorStyle}>{error}</div>}
            
            <div style={inputGroupStyle}>
              <label htmlFor="email" style={labelStyle}>Correo Electrónico</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                style={inputStyle}
                required
              />
            </div>
            
            <div style={inputGroupStyle}>
              <label htmlFor="password" style={labelStyle}>Contraseña</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                style={inputStyle}
                required
              />
              <div 
                style={linkStyle} 
                onClick={() => setStep('forgot')}
              >
                ¿Olvidaste tu contraseña?
              </div>
            </div>
            
            <ViabtcStyleButton 
              type="submit" 
              disabled={isLoading}
              style={{ width: '100%' }}
            >
              {isLoading ? 'Verificando...' : 'Acceder'}
            </ViabtcStyleButton>
            
            <div style={orDividerStyle}>
              <div style={dividerLineStyle}></div>
              <div style={dividerTextStyle}>o</div>
              <div style={dividerLineStyle}></div>
            </div>
            
            <div 
              style={googleButtonStyle} 
              onClick={handleGoogleLogin}
            >
              <svg style={googleIconStyle} viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Continuar con Google
            </div>
            
            <div 
              style={linkStyle} 
              onClick={() => setStep('register')}
            >
              ¿No tienes cuenta? Crear una cuenta
            </div>
            
            <div style={footerTextStyle}>
              Un Pool SOLO sin tasas, sin comisiones.<br />
              Como su nombre, como Latinoamérica: LIBRE.
            </div>
          </form>
        )}
        
        {step === 'register' && (
          <form onSubmit={handleRegisterSubmit} style={formStyle}>
            <h2 style={{ fontSize: '18px', marginBottom: '10px', color: '#333' }}>Crear Cuenta</h2>
            
            {error && <div style={errorStyle}>{error}</div>}
            
            <div style={inputGroupStyle}>
              <label htmlFor="register-email" style={labelStyle}>Correo Electrónico</label>
              <input
                type="email"
                id="register-email"
                value={registerData.email}
                onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                placeholder="tu@email.com"
                style={inputStyle}
                required
              />
            </div>
            
            <div style={inputGroupStyle}>
              <label htmlFor="register-username" style={labelStyle}>Nombre de Usuario</label>
              <input
                type="text"
                id="register-username"
                value={registerData.username}
                onChange={(e) => setRegisterData({ ...registerData, username: e.target.value })}
                placeholder="satoshi"
                style={inputStyle}
                required
              />
            </div>
            
            <div style={inputGroupStyle}>
              <label htmlFor="register-password" style={labelStyle}>Contraseña</label>
              <input
                type="password"
                id="register-password"
                value={registerData.password}
                onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                placeholder="••••••••"
                style={inputStyle}
                required
              />
            </div>
            
            <div style={inputGroupStyle}>
              <label htmlFor="register-confirm-password" style={labelStyle}>Confirmar Contraseña</label>
              <input
                type="password"
                id="register-confirm-password"
                value={registerData.confirmPassword}
                onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
                placeholder="••••••••"
                style={inputStyle}
                required
              />
            </div>
            
            <ViabtcStyleButton 
              type="submit" 
              disabled={isLoading}
              style={{ width: '100%' }}
            >
              {isLoading ? 'Creando cuenta...' : 'Crear Cuenta'}
            </ViabtcStyleButton>
            
            <div 
              style={linkStyle} 
              onClick={() => setStep('login')}
            >
              ¿Ya tienes cuenta? Iniciar sesión
            </div>
          </form>
        )}
        
        {step === 'forgot' && (
          <form onSubmit={handleForgotPassword} style={formStyle}>
            <h2 style={{ fontSize: '18px', marginBottom: '10px', color: '#333' }}>Recuperar Contraseña</h2>
            
            <p style={{ fontSize: '12px', color: '#666', marginBottom: '15px' }}>
              Ingresa tu correo electrónico y te enviaremos un enlace para restablecer tu contraseña.
            </p>
            
            <div style={inputGroupStyle}>
              <label htmlFor="forgot-email" style={labelStyle}>Correo Electrónico</label>
              <input
                type="email"
                id="forgot-email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                style={inputStyle}
                required
              />
            </div>
            
            <ViabtcStyleButton 
              type="submit" 
              disabled={isLoading}
              style={{ width: '100%' }}
            >
              {isLoading ? 'Enviando...' : 'Enviar Enlace de Recuperación'}
            </ViabtcStyleButton>
            
            <div 
              style={linkStyle} 
              onClick={() => setStep('login')}
            >
              Volver a Iniciar Sesión
            </div>
          </form>
        )}
      </ViabtcStyleCard>
    </div>
  );
};

export default AuthGate;