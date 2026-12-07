import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, Package, Boxes, Printer, LogOut, Menu, 
  ArrowLeft, FilePlus, Search, ClipboardList, BarChart3, Database, Activity
} from 'lucide-react';
import { useState } from 'react';

export default function MenuOPE() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Leer usuario
  const user = JSON.parse(localStorage.getItem('varflex_user') || '{"name":"Admin","role":"Administrador"}');

  const handleLogout = () => {
    localStorage.removeItem('varflex_user');
    navigate('/');
  };

  // Opciones del módulo OPE
  const opciones = [
    { 
      id: 'crear', 
      titulo: 'Crear OPE', 
      descripcion: 'Generar una nueva orden de producción.',
      icono: <FilePlus className="w-8 h-8" />, 
      ruta: '/ope/crear',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'hover:border-blue-400'
    },
    { 
      id: 'revisar', 
      titulo: 'Revisar OPE', 
      descripcion: 'Consultar y editar órdenes existentes.',
      icono: <Search className="w-8 h-8" />, 
      ruta: '/ope/revisar',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'hover:border-green-400'
    },
    { 
      id: 'registro', 
      titulo: 'Registro Diario', 
      descripcion: 'Ingresar consumo de materiales y producción.',
      icono: <ClipboardList className="w-8 h-8" />, 
      ruta: '/ope/registro',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      borderColor: 'hover:border-orange-400'
    },
    { 
      id: 'lista', 
      titulo: 'Lista de Registros', 
      descripcion: 'Ver el historial y estado de todas las OPE.',
      icono: <Database className="w-8 h-8" />, 
      ruta: '/ope/lista',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'hover:border-purple-400'
    },
    { 
      id: 'reportes', 
      titulo: 'Reportes OPE', 
      descripcion: 'Análisis de eficiencia, mermas y rendimiento.',
      icono: <BarChart3 className="w-8 h-8" />, 
      ruta: '/ope/reportes',
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      borderColor: 'hover:border-red-400'
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex font-sans">
      
      {/* ==================== SIDEBAR ==================== */}
      <aside className={`bg-[#0f172a] text-white transition-all duration-300 flex flex-col ${sidebarOpen ? 'w-64' : 'w-20'}`}>
        <div className="flex items-center gap-3 p-6 border-b border-gray-700">
          <div className="bg-varflex-blue p-2 rounded-lg">
            <Activity className="w-6 h-6 text-white" />
          </div>
          {sidebarOpen && (
            <div>
              <h1 className="text-xl font-bold tracking-wider">VARFLEX</h1>
              <p className="text-[10px] text-gray-400 uppercase">Sistema Operativo</p>
            </div>
          )}
        </div>

        <nav className="flex-1 p-4 space-y-2 mt-4">
          <button onClick={() => navigate('/dashboard')} className="w-full flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg transition-colors">
            <LayoutDashboard className="w-5 h-5 shrink-0" />
            {sidebarOpen && <span>Dashboard</span>}
          </button>
          
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-varflex-teal text-white rounded-lg transition-colors">
            <Package className="w-5 h-5 shrink-0" />
            {sidebarOpen && <span className="font-medium">Producción (OPE)</span>}
          </button>
          
          <button onClick={() => navigate('/almacen')} className="w-full flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg transition-colors">
            <Boxes className="w-5 h-5 shrink-0" />
            {sidebarOpen && <span>Almacén</span>}
          </button>
          
          <button onClick={() => navigate('/flexo')} className="w-full flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg transition-colors">
            <Printer className="w-5 h-5 shrink-0" />
            {sidebarOpen && <span>Flexografía</span>}
          </button>
        </nav>

        <div className="p-4 border-t border-gray-700">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-900/20 hover:text-red-300 rounded-lg transition-colors">
            <LogOut className="w-5 h-5 shrink-0" />
            {sidebarOpen && <span>Cerrar Sesión</span>}
          </button>
        </div>
      </aside>

      {/* ==================== MAIN CONTENT ==================== */}
      <main className="flex-1 flex flex-col overflow-hidden">
        
        {/* Top Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center z-10">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-gray-100 rounded-lg text-gray-600">
              <Menu className="w-6 h-6" />
            </button>
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
              <span className="hidden md:inline">Producción (OPE)</span>
              <span className="hidden md:inline">/</span>
              <span className="text-gray-800 font-bold">Gestión de Órdenes</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right hidden md:block">
              <p className="font-bold text-gray-800 text-sm">{user.name}</p>
              <p className="text-xs text-varflex-teal font-medium">{user.role}</p>
            </div>
            <div className="w-10 h-10 bg-varflex-blue text-white rounded-full flex items-center justify-center font-bold text-lg">
              {user.name.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10">
          
          <div className="max-w-6xl mx-auto">
            
            {/* Botón Volver */}
            <button 
              onClick={() => navigate('/dashboard')}
              className="flex items-center gap-2 text-gray-500 hover:text-varflex-blue font-medium mb-6 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Volver al Menú Principal
            </button>

            {/* Título */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-800">Extrusión - Corte - Sellado</h1>
              <p className="text-gray-500 text-lg mt-1">Seleccione la acción que desea realizar en el módulo de producción</p>
            </div>

            {/* Grid de Opciones */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {opciones.map((op) => (
                <button
                  key={op.id}
                  onClick={() => navigate(op.ruta)}
                  className={`bg-white p-6 rounded-xl shadow-sm border-2 border-transparent ${op.borderColor} hover:shadow-md transition-all duration-300 flex flex-col items-start text-left group`}
                >
                  <div className={`${op.bgColor} ${op.color} p-3 rounded-lg mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    {op.icono}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-varflex-blue transition-colors">
                    {op.titulo}
                  </h3>
                  <p className="text-gray-500 text-sm">
                    {op.descripcion}
                  </p>
                </button>
              ))}
            </div>

          </div>

        </div>
      </main>
    </div>
  );
}