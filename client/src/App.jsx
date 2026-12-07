import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Ordenes from './pages/Ordenes.jsx';
import Equipos from './pages/Equipos.jsx';
import Tecnicos from './pages/Tecnicos.jsx';
import Simulacion from './pages/Simulacion.jsx';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/ordenes" element={<Ordenes />} />
        <Route path="/equipos" element={<Equipos />} />
        <Route path="/tecnicos" element={<Tecnicos />} />
        <Route path="/simulacion" element={<Simulacion />} />
      </Routes>
    </Layout>
  );
}
