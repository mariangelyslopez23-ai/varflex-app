import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import MenuOPE from './pages/OPE/MenuOPE';
import RegistroExtrusion from './pages/OPE/RegistroExtrusion';
import CrearOPE from './pages/OPE/CrearOPE';
import ListaOPE from './pages/OPE/ListaOPE'; // <-- NUEVO IMPORT

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        
        {/* Rutas de OPE */}
        <Route path="/ope" element={<MenuOPE />} />
        <Route path="/ope/crear" element={<CrearOPE />} />
        <Route path="/ope/registro" element={<RegistroExtrusion />} />
        <Route path="/ope/lista" element={<ListaOPE />} /> {/* <-- NUEVA RUTA */}
        
        {/* Rutas temporales */}
        <Route path="/ope/revisar" element={<div className="p-10 text-2xl">Revisar OPE en construcción...</div>} />
        <Route path="/ope/reportes" element={<div className="p-10 text-2xl">Reportes en construcción...</div>} />

        <Route path="/opp" element={<div className="p-10 text-2xl">Módulo OPP en construcción...</div>} />
        <Route path="/almacen" element={<div className="p-10 text-2xl">Módulo Almacén en construcción...</div>} />
        <Route path="/flexo" element={<div className="p-10 text-2xl">Módulo Flexo en construcción...</div>} />
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;