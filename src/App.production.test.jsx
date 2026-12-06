import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { BACKEND_UNAVAILABLE_MESSAGE, DEMO_USER } from './config';

// Simula un build de producción: modo demo apagado.
vi.mock('./config', async (importOriginal) => ({
  ...(await importOriginal()),
  DEMO_MODE: false,
}));

beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
  vi.spyOn(console, 'warn').mockImplementation(() => {});
});
afterEach(() => vi.unstubAllGlobals());

describe('producción (modo demo apagado)', () => {
  it('no muestra el botón de Google ni las credenciales demo', () => {
    render(<App />);
    expect(screen.queryByRole('button', { name: /google/i })).not.toBeInTheDocument();
    expect(screen.queryByText(/Modo demo/)).not.toBeInTheDocument();
  });

  it('las credenciales demo no dan acceso', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByLabelText('Correo Electrónico'), DEMO_USER.email);
    await user.type(screen.getByLabelText('Contraseña'), DEMO_USER.password);
    await user.click(screen.getByRole('button', { name: 'Acceder' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(BACKEND_UNAVAILABLE_MESSAGE);
    expect(screen.queryByRole('button', { name: 'Mis Mineros' })).not.toBeInTheDocument();
    expect(screen.queryByLabelText(/código de verificación/i)).not.toBeInTheDocument();
  });
});
