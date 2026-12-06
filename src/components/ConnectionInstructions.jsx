import ViabtcStyleCard from './ViabtcStyleCard';
import { STRATUM_HOST, STRATUM_PORT, STRATUM_URL, STRATUM_BACKUP_URL } from '../config';

const instructionsStyle = { fontSize: '14px', lineHeight: '1.6', color: '#333' };

const codeBlockStyle = {
  backgroundColor: '#f0f2f5',
  borderRadius: '4px',
  padding: '10px',
  fontFamily: 'monospace',
  overflowX: 'auto',
  marginTop: '10px',
  marginBottom: '15px',
};

const highlightStyle = { color: '#F7931A', fontWeight: 'bold' };

const Heading = ({ children }) => (
  <p style={{ marginBottom: '10px' }}>
    <span style={highlightStyle}>{children}</span>
  </p>
);

/** Instrucciones para conectar un minero al pool. Compartido por Dashboard y "Mis Mineros". */
const ConnectionInstructions = ({ username }) => (
  <ViabtcStyleCard title="Instrucciones de Conexión">
    <div style={instructionsStyle}>
      <p style={{ marginBottom: '15px' }}>
        Para conectar tu minero a LibrePool, utiliza la siguiente información en la configuración de
        tu dispositivo:
      </p>

      <Heading>URL del Pool (Stratum):</Heading>
      <div style={codeBlockStyle}>
        <code>{STRATUM_URL}</code> (Puerto Principal)
        <br />
        <code>{STRATUM_BACKUP_URL}</code> (Puerto Secundario/Respaldo)
      </div>

      <Heading>Usuario (Worker Name):</Heading>
      <p style={{ marginBottom: '15px' }}>Tu nombre de usuario es único y sigue el formato:</p>
      <div style={codeBlockStyle}>
        <code>
          librepool.<span style={highlightStyle}>{username}</span>.
          <span style={highlightStyle}>[nombre_de_tu_máquina]</span>
        </code>
      </div>
      <p style={{ marginBottom: '15px' }}>
        Reemplaza <span style={highlightStyle}>[nombre_de_tu_máquina]</span> por un nombre que
        identifique a tu minero (ej: minero-casa, asic-s9, rig-gpu-01).
      </p>

      <Heading>Contraseña (Password):</Heading>
      <p style={{ marginBottom: '15px' }}>
        Puedes usar cualquier contraseña, pero por convención se utiliza:
      </p>
      <div style={codeBlockStyle}>
        <code>x</code>
      </div>

      <Heading>Ejemplo de Configuración (Antminer):</Heading>
      <div style={codeBlockStyle}>
        <code>
          Pool 1: {STRATUM_URL}
          <br />
          Worker: librepool.{username}.AntminerS9
          <br />
          Password: x
          <br />
          <br />
          Pool 2: {STRATUM_BACKUP_URL}
          <br />
          Worker: librepool.{username}.AntminerS9
          <br />
          Password: x
        </code>
      </div>

      <Heading>Ejemplo de Configuración (NerdMiner):</Heading>
      <div style={codeBlockStyle}>
        <code>
          &quot;pool_url&quot;: &quot;{STRATUM_HOST}&quot;,
          <br />
          &quot;pool_port&quot;: &quot;{STRATUM_PORT}&quot;,
          <br />
          &quot;pool_user&quot;: &quot;librepool.{username}.NerdMiner&quot;,
          <br />
          &quot;pool_pass&quot;: &quot;x&quot;
        </code>
      </div>

      <p>Si tienes dudas, consulta las guías específicas para tu tipo de minero.</p>
    </div>
  </ViabtcStyleCard>
);

export default ConnectionInstructions;
