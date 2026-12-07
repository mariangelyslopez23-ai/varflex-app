import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, Package, Boxes, Printer, LogOut, Menu, 
  TrendingUp, TrendingDown, Activity, Clock, AlertTriangle,
  CheckCircle2, ArrowUpRight, ArrowDownRight, BarChart3
} from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Leer usuario (simulado por ahora)
  const user = JSON.parse(localStorage.getItem('varflex_user') || '{"name":"Admin","role":"Administrador"}');

  const handleLogout = () => {
    localStorage.removeItem('varflex_user');
    navigate('/');
  };

  // KPIs Simulados para el Dashboard
  const kpis = [
    { titulo: 'Producción Mes', valor: '47,890', unidad: 'Kg', cambio: '+12%', tipo: 'up' },
    { titulo: 'Eficiencia Línea', valor: '94.2', unidad: '%', cambio: '+2.5%', tipo: 'up' },
    { titulo: 'Merma (Proceso)', valor: '2.3', unidad: '%', cambio: '-0.8%', tipo: 'down' },
  ];

  // Órdenes simuladas para la tabla
  const ordenesRecientes = [
    { id: 'OPE-2026-4821', producto: 'Supermax', cliente: 'SUPERMAX', medida: 'Stuco Gris 10KG (48x80x9)', progreso: 70, estado: 'En Proceso' },
    { id: 'OPE-2026-9932', producto: 'Pegoval', cliente: 'PEGOVAL C,A', medida: 'Pego Gris 14KG (48x80x9)', progreso: 100, estado: 'Completada' },
    { id: 'OPE-2026-7412', producto: 'Cal', cliente: 'CAL SANTA BARBARA', medida: 'Cal 8KG (48X80X9)', progreso: 20, estado: 'En Proceso' },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex font-sans">
      
      {/* ==================== SIDEBAR ==================== */}
      <aside className={`bg-[#0f172a] text-white transition-all duration-300 flex flex-col ${sidebarOpen ? 'w-64' : 'w-20'}`}>
        {/* Logo / Marca */}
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

        {/* Menú de Navegación */}
        <nav className="flex-1 p-4 space-y-2 mt-4">
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-varflex-teal text-white rounded-lg transition-colors">
            <LayoutDashboard className="w-5 h-5 shrink-0" />
            {sidebarOpen && <span className="font-medium">Dashboard</span>}
          </button>
          
          <button onClick={() => navigate('/ope')} className="w-full flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg transition-colors">
            <Package className="w-5 h-5 shrink-0" />
            {sidebarOpen && <span>Producción (OPE)</span>}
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

        {/* Footer del Sidebar */}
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
            <h2 className="text-xl font-bold text-gray-800 hidden md:block">Dashboard General</h2>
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

        {/* Dashboard Content (Scrollable) */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Fila 1: Tarjetas KPI */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {kpis.map((kpi, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col justify-between">
                <div className="flex justify-between items-start mb-4">
                  <p className="text-gray-500 font-medium">{kpi.titulo}</p>
                  <div className={`p-2 rounded-lg ${kpi.tipo === 'up' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                    {kpi.tipo === 'up' ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
                  </div>
                </div>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-4xl font-black text-gray-800">{kpi.valor}</h3>
                  <span className="text-lg text-gray-500 font-medium">{kpi.unidad}</span>
                </div>
                <div className={`flex items-center gap-1 mt-2 text-sm font-medium ${kpi.tipo === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                  {kpi.tipo === 'up' ? <ArrowUpRight className="w-4 h-4"/> : <ArrowDownRight className="w-4 h-4"/>}
                  {kpi.cambio} vs. mes anterior
                </div>
              </div>
            ))}
          </div>

          {/* Fila 2: Tabla de Órdenes Recientes */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                <Clock className="w-5 h-5 text-varflex-blue" /> Estado de Órdenes Recientes
              </h3>
              <button onClick={() => navigate('/ope')} className="text-sm font-medium text-varflex-teal hover:underline flex items-center gap-1">
                Ver todas <ArrowUpRight className="w-4 h-4"/>
              </button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 text-sm text-gray-500">
                    <th className="pb-3 font-medium">N° Orden</th>
                    <th className="pb-3 font-medium">Cliente</th>
                    <th className="pb-3 font-medium">Producto</th>
                    <th className="pb-3 font-medium text-center">Progreso</th>
                    <th className="pb-3 font-medium text-center">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {ordenesRecientes.map((orden) => (
                    <tr key={orden.id} className="hover:bg-gray-50 transition-colors">
                      <td className="py-4 font-bold text-gray-800">{orden.id}</td>
                      <td className="py-4 text-gray-600">{orden.cliente}</td>
                      <td className="py-4 text-gray-600">{orden.medida}</td>
                      <td className="py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div className="bg-varflex-blue h-2.5 rounded-full" style={{ width: `${orden.progreso}%` }}></div>
                          </div>
                          <span className="text-xs font-bold text-gray-700">{orden.progreso}%</span>
                        </div>
                      </td>
                      <td className="py-4 text-center">
                        <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${
                          orden.estado === 'Completada' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-blue-100 text-blue-700'
                        }`}>
                          {orden.estado === 'Completada' ? <CheckCircle2 className="w-3 h-3"/> : <Activity className="w-3 h-3"/>}
                          {orden.estado}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Fila 3: Gráficos / Alertas (Opcional para el prototipo) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Gráfico Simulado */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-varflex-teal" /> Rendimiento de Producción
              </h3>
              <div className="flex items-end gap-2 h-40">
                {[40, 70, 55, 90, 65, 80, 95].map((height, i) => (
                  <div key={i} className="flex-1 bg-blue-100 rounded-t-md relative group">
                    <div className="absolute bottom-0 w-full bg-varflex-blue rounded-t-md transition-all duration-500" style={{ height: `${height}%` }}></div>
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-2 text-xs text-gray-400">
                <span>Lun</span><span>Mar</span><span>Mié</span><span>Jue</span><span>Vie</span><span>Sáb</span><span>Dom</span>
              </div>
            </div>

            {/* Alertas */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-500" /> Alertas y Notificaciones
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg border border-orange-100">
                  <AlertTriangle className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">Materia Prima Baja</p>
                    <p className="text-xs text-gray-500 mt-1">El stock de Polietileno de Baja está por debajo del mínimo.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border border-blue-100">
                  <Clock className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">Turno Nocturno</p>
                    <p className="text-xs text-gray-500 mt-1">La orden OPE-2026-5561 está pendiente por iniciar.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}