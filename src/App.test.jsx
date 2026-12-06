import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { DEMO_2FA_CODE, DEMO_USER } from './config';

beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
  vi.spyOn(console, 'warn').mockImplementation(() => {});
});
afterEach(() => {
  window.history.replaceState(null, '', '/');
  vi.unstubAllGlobals();
});

it('muestra una portada pública con los datos de conexión y el acceso al demo', async () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Miná Bitcoin/);
  expect(screen.getByRole('link', { name: /panel demo/i })).toHaveAttribute('href', '#demo');
  expect(screen.getByRole('heading', { name: 'Conectá tu minero.' })).toBeInTheDocument();
  expect(await screen.findAllByText('Sin datos')).toHaveLength(3);
});

describe('flujo de acceso (modo demo)', () => {
  beforeEach(() => window.history.replaceState(null, '', '/#demo'));

  it('rechaza credenciales incorrectas', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(
      await screen.findByLabelText('Correo Electrónico', {}, { timeout: 3000 }),
      'otro@example.com',
    );
    await user.type(screen.getByLabelText('Contraseña'), 'mala');
    await user.click(screen.getByRole('button', { name: 'Acceder' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Credenciales incorrectas');
  });

  it('entra al dashboard tras login y 2FA', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(
      await screen.findByLabelText('Correo Electrónico', {}, { timeout: 3000 }),
      DEMO_USER.email,
    );
    await user.type(screen.getByLabelText('Contraseña'), DEMO_USER.password);
    await user.click(screen.getByRole('button', { name: 'Acceder' }));

    const codeInput = await screen.findByLabelText(
      /código de verificación/i,
      {},
      { timeout: 3000 },
    );
    await user.type(codeInput, DEMO_2FA_CODE);
    await user.click(screen.getByRole('button', { name: 'Verificar' }));

    expect(await screen.findByRole('button', { name: 'Mis Mineros' })).toBeInTheDocument();
    expect(
      await screen.findByText('Instrucciones de Conexión', {}, { timeout: 3000 }),
    ).toBeInTheDocument();
  });
});
