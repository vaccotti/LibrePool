import { useState } from 'react';
import ViabtcStyleCard from './ViabtcStyleCard';
import ViabtcStyleButton from './ViabtcStyleButton';
import TwoFactorSetup from './TwoFactorSetup';
import { BACKEND_UNAVAILABLE_MESSAGE, DEMO_MODE, DEMO_USER, LINKS } from '../config';
import {
  AVATAR_ALLOWED_TYPES,
  validateAvatarFile,
  validatePasswordChange,
} from '../utils/validation';

const messageStyle = (isError) => ({
  fontSize: '12px',
  marginTop: '10px',
  color: isError ? '#ff4d4f' : '#389e0d',
});

const UserProfileMenu = ({ user, onClose, onLogout }) => {
  const [activeSection, setActiveSection] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user.name || '',
    email: user.email || '',
    avatar: user.avatar || null,
  });
  const [password, setPassword] = useState({
    current: '',
    new: '',
    confirm: '',
  });
  const [showTwoFactorSetup, setShowTwoFactorSetup] = useState(false);
  // Fuera del modo demo no hay servidor que guarde el secreto TOTP, así que el 2FA
  // no se puede activar de verdad: se muestra como no disponible en vez de "Activada".
  const [has2FA, setHas2FA] = useState(DEMO_MODE && Boolean(user.has2FA));
  const [passwordMessage, setPasswordMessage] = useState(null); // { text, isError }
  const [avatarError, setAvatarError] = useState('');

  // URL del avatar de @peztresojos en X
  const founderAvatarUrl = 'https://unavatar.io/twitter/peztresojos'; // Usamos unavatar.io para obtener el avatar de X
  // URL del isologo de Wallet of Satoshi (ACTUALIZADA)
  const wosIsologoUrl =
    'https://4tsix0yujj.ufs.sh/f/2vMRHqOYUHc0i6Wj79U3SvywDhA4KtNVcgeG7fQn92ZEUMjC';

  const handleProfileUpdate = () => {
    // En producción: enviar datos al servidor (sin registrarlos en consola).
    setIsEditing(false);
  };

  const handlePasswordChange = () => {
    if (!DEMO_MODE) {
      setPasswordMessage({ text: BACKEND_UNAVAILABLE_MESSAGE, isError: true });
      return;
    }

    const error = validatePasswordChange({
      current: password.current,
      next: password.new,
      confirm: password.confirm,
    });
    if (error) {
      setPasswordMessage({ text: error, isError: true });
      return;
    }

    // En modo demo la contraseña actual debe ser la del usuario demo.
    // En producción esta comprobación la hace el servidor, nunca el navegador.
    if (password.current !== DEMO_USER.password) {
      setPasswordMessage({ text: 'La contraseña actual no es correcta.', isError: true });
      return;
    }

    setPassword({ current: '', new: '', confirm: '' });
    setPasswordMessage({ text: 'Contraseña actualizada (demo: no se guarda).', isError: false });
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    e.target.value = ''; // Permite volver a elegir el mismo archivo tras un error
    if (!file) return;

    const error = validateAvatarFile(file);
    if (error) {
      setAvatarError(error);
      return;
    }

    setAvatarError('');
    // En producción: subir al servidor, que debe volver a validar tipo y tamaño
    // y servir el archivo desde otro dominio o con Content-Type fijo.
    const reader = new FileReader();
    reader.onload = (event) => {
      setProfileData((current) => ({ ...current, avatar: event.target.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleTwoFactorComplete = (_secret) => {
    // En producción: guardar en servidor
    // No registrar nunca el secreto en consola ni en logs.
    setShowTwoFactorSetup(false);
    setHas2FA(true);
  };

  const containerStyle = {
    position: 'fixed',
    top: 0,
    right: 0,
    bottom: 0,
    width: '350px', // Ancho ajustado
    backgroundColor: '#FFFFFF',
    boxShadow: '-5px 0 25px rgba(0, 0, 0, 0.1)',
    zIndex: 1000,
    overflowY: 'auto',
    transition: 'transform 0.3s ease',
  };

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px 20px', // Padding ajustado
    borderBottom: '1px solid #f0f0f0',
  };

  const closeButtonStyle = {
    background: 'none',
    border: 'none',
    fontSize: '20px', // Tamaño ajustado
    cursor: 'pointer',
    color: '#666',
  };

  const menuStyle = {
    display: 'flex',
    borderBottom: '1px solid #f0f0f0',
  };

  const menuItemStyle = (isActive) => ({
    padding: '12px 15px', // Padding ajustado
    cursor: 'pointer',
    borderBottom: isActive ? '2px solid #1890ff' : 'none',
    color: isActive ? '#333' : '#666',
    fontWeight: isActive ? '500' : 'normal',
    fontSize: '14px', // Tamaño ajustado
  });

  const contentStyle = {
    padding: '20px',
  };

  const avatarContainerStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: '20px',
  };

  const avatarStyle = {
    width: '80px', // Tamaño ajustado
    height: '80px', // Tamaño ajustado
    borderRadius: '50%',
    backgroundColor: '#f0f2f5',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: '10px',
    overflow: 'hidden',
    fontSize: '30px', // Tamaño ajustado
    color: '#666',
    fontWeight: '500',
  };

  const formGroupStyle = {
    marginBottom: '15px', // Margen ajustado
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '5px', // Margen ajustado
    fontSize: '12px', // Tamaño ajustado
    color: '#666',
  };

  const inputStyle = {
    backgroundColor: '#fff',
    border: '1px solid #d9d9d9',
    borderRadius: '4px',
    padding: '8px 12px',
    fontSize: '14px',
    width: '100%',
  };

  const securityItemStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 0', // Padding ajustado
    borderBottom: '1px solid #f0f0f0',
    fontSize: '14px', // Tamaño ajustado
  };

  const contactItemStyle = {
    display: 'flex',
    alignItems: 'center',
    padding: '12px 0', // Padding ajustado
    borderBottom: '1px solid #f0f0f0',
    color: '#333',
    textDecoration: 'none',
    fontSize: '14px', // Tamaño ajustado
  };

  const iconStyle = {
    marginRight: '10px', // Margen ajustado
    width: '20px', // Tamaño ajustado
    height: '20px', // Tamaño ajustado
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f2f5',
    borderRadius: '50%',
    fontSize: '12px', // Tamaño ajustado
    color: '#666',
  };

  const founderInfoStyle = {
    display: 'flex',
    alignItems: 'center',
    marginTop: '10px',
    fontSize: '12px',
    color: '#666',
  };

  const founderAvatarStyle = {
    width: '24px', // Tamaño del avatar del fundador
    height: '24px', // Tamaño del avatar del fundador
    borderRadius: '50%',
    marginLeft: '5px', // Margen a la izquierda del avatar
    marginRight: '8px', // Margen a la derecha del avatar
  };

  const donationInfoStyle = {
    display: 'flex',
    alignItems: 'center',
    marginTop: '10px',
    fontSize: '12px',
    color: '#666',
  };

  const wosIsologoStyle = {
    width: '24px', // Tamaño del isologo
    height: '24px', // Tamaño del isologo
    marginRight: '8px', // Margen a la derecha del isologo
  };

  // Renderizar sección de perfil
  const renderProfile = () => (
    <div>
      <div style={avatarContainerStyle}>
        <div style={avatarStyle}>
          {profileData.avatar ? (
            <img
              src={profileData.avatar}
              alt="Avatar"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <span>{profileData.name ? profileData.name[0].toUpperCase() : '?'}</span>
          )}
        </div>

        {isEditing && (
          <input
            type="file"
            accept={AVATAR_ALLOWED_TYPES.join(',')}
            onChange={handleAvatarChange}
            style={{ display: 'none' }}
            id="avatar-upload"
          />
        )}

        {isEditing && (
          <label
            htmlFor="avatar-upload"
            style={{ cursor: 'pointer', color: '#1890ff', fontSize: '12px' }}
          >
            Cambiar foto
          </label>
        )}

        {avatarError && (
          <p role="alert" style={messageStyle(true)}>
            {avatarError}
          </p>
        )}
      </div>

      <div style={formGroupStyle}>
        <label style={labelStyle}>Nombre</label>
        <input
          type="text"
          value={profileData.name}
          onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
          style={inputStyle}
          disabled={!isEditing}
        />
      </div>

      <div style={formGroupStyle}>
        <label style={labelStyle}>Correo Electrónico</label>
        <input
          type="email"
          value={profileData.email}
          onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
          style={inputStyle}
          disabled={!isEditing}
        />
      </div>

      {isEditing ? (
        <div
          style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '15px' }}
        >
          <ViabtcStyleButton primary={false} onClick={() => setIsEditing(false)}>
            Cancelar
          </ViabtcStyleButton>
          <ViabtcStyleButton onClick={handleProfileUpdate}>Guardar</ViabtcStyleButton>
        </div>
      ) : (
        <ViabtcStyleButton
          onClick={() => setIsEditing(true)}
          style={{ width: '100%', marginTop: '15px' }}
        >
          Editar Perfil
        </ViabtcStyleButton>
      )}
    </div>
  );

  // Renderizar sección de seguridad
  const renderSecurity = () => (
    <div>
      <h3 style={{ marginBottom: '20px', fontSize: '16px', color: '#333' }}>
        Seguridad de la Cuenta
      </h3>

      <div style={securityItemStyle}>
        <div>
          <h4 style={{ marginBottom: '5px', fontSize: '14px', color: '#333' }}>
            Autenticación de Dos Factores
          </h4>
          <p style={{ fontSize: '12px', color: '#666' }}>
            {!DEMO_MODE
              ? 'No disponible todavía: requiere el servidor'
              : has2FA
                ? 'Activada (demo: no protege la cuenta)'
                : 'Desactivada'}
          </p>
        </div>
        <ViabtcStyleButton
          onClick={() => setShowTwoFactorSetup(true)}
          primary={!has2FA}
          disabled={!DEMO_MODE}
          style={{ padding: '6px 12px', fontSize: '12px' }}
        >
          {has2FA ? 'Reconfigurar' : 'Activar'}
        </ViabtcStyleButton>
      </div>

      <h3 style={{ margin: '20px 0 15px', fontSize: '16px', color: '#333' }}>Cambiar Contraseña</h3>

      <div style={formGroupStyle}>
        <label style={labelStyle}>Contraseña Actual</label>
        <input
          type="password"
          value={password.current}
          onChange={(e) => setPassword({ ...password, current: e.target.value })}
          style={inputStyle}
        />
      </div>

      <div style={formGroupStyle}>
        <label style={labelStyle}>Nueva Contraseña</label>
        <input
          type="password"
          value={password.new}
          onChange={(e) => setPassword({ ...password, new: e.target.value })}
          style={inputStyle}
        />
      </div>

      <div style={formGroupStyle}>
        <label style={labelStyle}>Confirmar Contraseña</label>
        <input
          type="password"
          value={password.confirm}
          onChange={(e) => setPassword({ ...password, confirm: e.target.value })}
          style={inputStyle}
        />
      </div>

      <ViabtcStyleButton
        onClick={handlePasswordChange}
        style={{ width: '100%', marginTop: '15px' }}
      >
        Cambiar Contraseña
      </ViabtcStyleButton>

      {passwordMessage && (
        <p
          role={passwordMessage.isError ? 'alert' : 'status'}
          style={messageStyle(passwordMessage.isError)}
        >
          {passwordMessage.text}
        </p>
      )}

      <h3 style={{ margin: '30px 0 15px', fontSize: '16px', color: '#333' }}>Sesiones</h3>

      <div style={{ marginBottom: '20px' }}>
        <ViabtcStyleButton primary={false} onClick={onLogout} style={{ width: '100%' }}>
          Cerrar Todas las Sesiones
        </ViabtcStyleButton>
      </div>
    </div>
  );

  // Renderizar sección de contacto
  const renderContact = () => (
    <div>
      <h3 style={{ marginBottom: '20px', fontSize: '16px', color: '#333' }}>Contacto y Soporte</h3>

      <a href={LINKS.website} target="_blank" rel="noopener noreferrer" style={contactItemStyle}>
        <div style={iconStyle}>🌐</div> {/* Icono genérico para web */}
        <div>
          <h4 style={{ marginBottom: '5px', fontSize: '14px', color: '#333' }}>Sitio Web</h4>
          <p style={{ fontSize: '12px', color: '#666' }}>{new URL(LINKS.website).host}</p>
        </div>
      </a>

      <a href={LINKS.telegram} target="_blank" rel="noopener noreferrer" style={contactItemStyle}>
        <div style={iconStyle}>📱</div>
        <div>
          <h4 style={{ marginBottom: '5px', fontSize: '14px', color: '#333' }}>Telegram</h4>
          <p style={{ fontSize: '12px', color: '#666' }}>@librepool</p>
        </div>
      </a>

      <a href={LINKS.issues} target="_blank" rel="noopener noreferrer" style={contactItemStyle}>
        <div style={iconStyle}>🐞</div>
        <div>
          <h4 style={{ marginBottom: '5px', fontSize: '14px', color: '#333' }}>
            Reportar Problemas
          </h4>
          <p style={{ fontSize: '12px', color: '#666' }}>GitHub Issues</p>
        </div>
      </a>

      <a
        href={LINKS.securityReport}
        target="_blank"
        rel="noopener noreferrer"
        style={contactItemStyle}
      >
        <div style={iconStyle}>🔒</div>
        <div>
          <h4 style={{ marginBottom: '5px', fontSize: '14px', color: '#333' }}>
            Reportar una Vulnerabilidad
          </h4>
          <p style={{ fontSize: '12px', color: '#666' }}>Reporte privado en GitHub</p>
        </div>
      </a>

      <div style={{ marginTop: '30px' }}>
        <h3 style={{ marginBottom: '15px', fontSize: '16px', color: '#333' }}>
          Acerca de LibrePool
        </h3>
        <p style={{ fontSize: '12px', color: '#666', marginBottom: '10px' }}>
          LibrePool es un software de código abierto para la gestión de pools de minería Bitcoin.
        </p>
        <p style={{ fontSize: '12px', color: '#666', marginBottom: '10px' }}>Versión: 1.0.0</p>
        <div style={founderInfoStyle}>
          Founder:
          <img src={founderAvatarUrl} alt="Avatar de @peztresojos" style={founderAvatarStyle} />
          <a
            href="https://twitter.com/peztresojos"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#1890ff', textDecoration: 'none' }}
          >
            @peztresojos
          </a>
        </div>

        <div style={donationInfoStyle}>
          Donations:
          <img src={wosIsologoUrl} alt="Isologo de Wallet of Satoshi" style={wosIsologoStyle} />
          <a
            href="mailto:vaccotti@walletofsatoshi.com"
            style={{ color: '#1890ff', textDecoration: 'none' }}
          >
            vaccotti@walletofsatoshi.com
          </a>
        </div>
      </div>
    </div>
  );

  // Renderizar contenido según la sección activa
  const renderContent = () => {
    if (showTwoFactorSetup) {
      return (
        <TwoFactorSetup
          accountName={profileData.email || user.name}
          onComplete={handleTwoFactorComplete}
          onCancel={() => setShowTwoFactorSetup(false)}
        />
      );
    }

    switch (activeSection) {
      case 'profile':
        return renderProfile();
      case 'security':
        return renderSecurity();
      case 'contact':
        return renderContact();
      default:
        return renderProfile();
    }
  };

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h2 style={{ fontSize: '18px', fontWeight: '500', color: '#333' }}>Mi Cuenta</h2>
        <button style={closeButtonStyle} onClick={onClose}>
          ×
        </button>
      </div>

      <div style={menuStyle}>
        <div
          style={menuItemStyle(activeSection === 'profile')}
          onClick={() => setActiveSection('profile')}
        >
          Perfil
        </div>
        <div
          style={menuItemStyle(activeSection === 'security')}
          onClick={() => setActiveSection('security')}
        >
          Seguridad
        </div>
        <div
          style={menuItemStyle(activeSection === 'contact')}
          onClick={() => setActiveSection('contact')}
        >
          Contacto
        </div>
      </div>

      <div style={contentStyle}>{renderContent()}</div>
    </div>
  );
};

export default UserProfileMenu;

// DONE
