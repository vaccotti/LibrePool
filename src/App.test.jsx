import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { DEMO_2FA_CODE, DEMO_USER } from './config';

beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
  vi.spyOn(console, 'warn').mockImplementation(() => {});
});
afterEach(() => vi.unstubAllGlobals());

describe('flujo de acceso (modo demo)', () => {
  it('rechaza credenciales incorrectas', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByLabelText('Correo Electrónico'), 'otro@example.com');
    await user.type(screen.getByLabelText('Contraseña'), 'mala');
    await user.click(screen.getByRole('button', { name: 'Acceder' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Credenciales incorrectas');
  });

  it('entra al dashboard tras login y 2FA', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByLabelText('Correo Electrónico'), DEMO_USER.email);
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

  it('el botón de Google (demo) también exige el código 2FA', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: /Continuar con Google/ }));

    const codeInput = await screen.findByLabelText(
      /código de verificación/i,
      {},
      { timeout: 3000 },
    );
    expect(screen.queryByRole('button', { name: 'Mis Mineros' })).not.toBeInTheDocument();

    await user.type(codeInput, '000000');
    await user.click(screen.getByRole('button', { name: 'Verificar' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Código incorrecto');
    expect(screen.queryByRole('button', { name: 'Mis Mineros' })).not.toBeInTheDocument();
  });
});
