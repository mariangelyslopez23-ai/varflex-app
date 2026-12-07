import { useNavigate } from 'react-router-dom';
import { Factory, Package, Boxes, Printer, LogOut, ChevronRight, UserCircle } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState({ name: 'Invitado', role: 'Sin Rol', shift: '' });

  useEffect(() => {
    // Leer el usuario guardado en el login
    const savedUser = localStorage.getItem('varflex_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const modulos = [
    { id: 'opp', titulo: 'Molino - Lavado - Cotufado', subtitulo: 'Gestión de Pellets (OPP)', icono: <Factory className="w-12 h-12 text-blue-600" />, colorFondo: 'bg-blue-50', ruta: '/opp' },
    { id: 'ope', titulo: 'Extrusión - Corte - Sellado', subtitulo: 'Producción de Bobinas y Bolsas (OPE)', icono: <Package className="w-12 h-12 text-green-600" />, colorFondo: 'bg-green-50', ruta: '/ope' },
    { id: 'almacen', titulo: 'Almacén', subtitulo: 'Control de Inventario y Materia Prima', icono: <Boxes className="w-12 h-12 text-orange-600" />, colorFondo: 'bg-orange-50', ruta: '/almacen' },
    { id: 'flexo', titulo: 'Flexografía', subtitulo: 'Impresión y Control de Tintas', icono: <Printer className="w-12 h-12 text-purple-600" />, colorFondo: 'bg-purple-50', ruta: '/flexo' }
  ];

  const handleLogout = () => {
    localStorage.removeItem('varflex_user');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Barra Superior */}
      <header className="bg-white shadow-sm px-6 py-4 flex justify-between items-center z-10">
        <div className="flex items-center gap-3">
          <div className="bg-varflex-blue p-2 rounded-lg">
            <Factory className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">VARFLEX</h1>
            <p className="text-sm text-gray-500">Sistema de Operaciones</p>
          </div>
        </div>
        <button onClick={handleLogout} className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-lg hover:bg-red-100 transition-colors font-medium">
          <LogOut className="w-5 h-5" /> Salir
        </button>
      </header>

      {/* NUEVO: Header Animado de Información de Usuario */}
      <div className="bg-varflex-teal text-white py-2 overflow-hidden shadow-inner flex items-center">
        <div className="animate-marquee flex items-center gap-8 text-lg font-medium px-4">
          <span className="flex items-center gap-2"><UserCircle className="w-5 h-5"/> USUARIO: {user.name.toUpperCase()}</span>
          <span>•</span>
          <span>ROL: {user.role.toUpperCase()}</span>
          <span>•</span>
          <span>ESTADO: CONECTADO AL SISTEMA</span>
          <span>•</span>
          <span>FECHA: {new Date().toLocaleDateString('es-VE')}</span>
        </div>
      </div>

      <main className="p-6 md:p-10 max-w-7xl mx-auto flex-1 w-full">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800">Menú Principal</h2>
          <p className="text-gray-500 text-lg mt-1">Seleccione el proceso que desea gestionar, {user.name}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {modulos.map((modulo) => (
            <button key={modulo.id} onClick={() => navigate(modulo.ruta)} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 hover:shadow-lg hover:border-varflex-blue transition-all duration-200 flex items-center gap-6 text-left group">
              <div className={`${modulo.colorFondo} p-4 rounded-xl`}>{modulo.icono}</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-800 group-hover:text-varflex-blue transition-colors">{modulo.titulo}</h3>
                <p className="text-gray-500 mt-1 text-lg">{modulo.subtitulo}</p>
              </div>
              <ChevronRight className="w-8 h-8 text-gray-300 group-hover:text-varflex-blue transition-colors" />
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}