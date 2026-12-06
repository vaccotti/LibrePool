import { lazy, Suspense, useEffect, useState } from 'react';
import Home from './components/Home';

const AuthGate = lazy(() => import('./components/AuthGate'));
const isDemoRoute = () => window.location.hash === '#demo';

export default function App() {
  const [showDemo, setShowDemo] = useState(isDemoRoute);

  useEffect(() => {
    const onHashChange = () => setShowDemo(isDemoRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  if (!showDemo) return <Home />;

  return (
    <div className="app">
      <aside className="demo-banner">
        <a href="#">← Inicio</a>
        <span>Panel demo · Equipos y actividad del pool simulados</span>
      </aside>
      <Suspense fallback={<p role="status">Cargando el panel demo…</p>}>
        <AuthGate />
      </Suspense>
    </div>
  );
}
