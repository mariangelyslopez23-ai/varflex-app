import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, Package, Boxes, Printer, LogOut, Menu, 
  ArrowLeft, Search, FileText, CheckCircle2, TrendingDown, 
  Gauge, Download, Printer as PrinterIcon
} from 'lucide-react';

// --- DATOS SIMULADOS PARA EL PROTOTIPO ---
const ordenesSimuladas = [
  {
    id: 'OPE-2026-4821',
    fecha: '2026-12-07',
    turno: 'D',
    operador: 'Juan Perez',
    maquina: 'Extrusora 1',
    producto: 'STUCO GRIS 10KG (48x80x9)',
    horasEfectivas: 9.0,
    plan: { baja: 500, lineal: 200, colorante: 15 },
    real: { baja: 490, lineal: 210, colorante: 15 },
    bobinas: [150, 145, 140, 130, 125],
    estado: 'COMPLETADA'
  },
  {
    id: 'OPE-2026-9932',
    fecha: '2026-12-07',
    turno: 'N',
    operador: 'Pedro Gomez',
    maquina: 'Extrusora 2',
    producto: 'PEGO GRIS 14KG (48x80x9)',
    horasEfectivas: 8.0,
    plan: { baja: 800, lineal: 300, colorante: 20 },
    real: { baja: 750, lineal: 280, colorante: 18 },
    bobinas: [200, 195, 180, 150],
    estado: 'EN_PROCESO'
  }
];

export default function RevisarOPE() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [busqueda, setBusqueda] = useState('');
  const [ordenSeleccionada, setOrdenSeleccionada] = useState<any>(null);

  const user = JSON.parse(localStorage.getItem('varflex_user') || '{"name":"Admin","role":"Administrador"}');

  const handleLogout = () => {
    localStorage.removeItem('varflex_user');
    navigate('/');
  };

  // Filtrar órdenes
  const ordenesFiltradas = ordenesSimuladas.filter(o => 
    o.id.toLowerCase().includes(busqueda.toLowerCase()) || 
    o.producto.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 flex font-sans">
      {/* ==================== SIDEBAR (Igual al Dashboard) ==================== */}
      <aside className={`bg-[#0f172a] text-white transition-all duration-300 flex flex-col ${sidebarOpen ? 'w-64' : 'w-20'}`}>
        <div className="flex items-center gap-3 p-6 border-b border-gray-700">
          <div className="bg-varflex-blue p-2 rounded-lg"><Package className="w-6 h-6 text-white" /></div>
          {sidebarOpen && <div><h1 className="text-xl font-bold tracking-wider">VARFLEX</h1><p className="text-[10px] text-gray-400 uppercase">Sistema Operativo</p></div>}
        </div>
        <nav className="flex-1 p-4 space-y-2 mt-4">
          <button onClick={() => navigate('/dashboard')} className="w-full flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg"><LayoutDashboard className="w-5 h-5 shrink-0" />{sidebarOpen && <span>Dashboard</span>}</button>
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-varflex-teal text-white rounded-lg"><Package className="w-5 h-5 shrink-0" />{sidebarOpen && <span>Producción (OPE)</span>}</button>
          <button onClick={() => navigate('/almacen')} className="w-full flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg"><Boxes className="w-5 h-5 shrink-0" />{sidebarOpen && <span>Almacén</span>}</button>
          <button onClick={() => navigate('/flexo')} className="w-full flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg"><Printer className="w-5 h-5 shrink-0" />{sidebarOpen && <span>Flexografía</span>}</button>
        </nav>
        <div className="p-4 border-t border-gray-700">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-900/20 hover:text-red-300 rounded-lg"><LogOut className="w-5 h-5 shrink-0" />{sidebarOpen && <span>Cerrar Sesión</span>}</button>
        </div>
      </aside>

      {/* ==================== MAIN CONTENT ==================== */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center z-10">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-gray-100 rounded-lg text-gray-600"><Menu className="w-6 h-6" /></button>
            <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
              <span className="hidden md:inline">Producción (OPE)</span><span className="hidden md:inline">/</span><span className="text-gray-800 font-bold">Revisar Órdenes</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden md:block"><p className="font-bold text-gray-800 text-sm">{user.name}</p><p className="text-xs text-varflex-teal font-medium">{user.role}</p></div>
            <div className="w-10 h-10 bg-varflex-blue text-white rounded-full flex items-center justify-center font-bold text-lg">{user.name.charAt(0).toUpperCase()}</div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 md:p-10">
          <div className="max-w-6xl mx-auto">
            
            <button onClick={() => navigate('/ope')} className="flex items-center gap-2 text-gray-500 hover:text-varflex-blue font-medium mb-6 transition-colors">
              <ArrowLeft className="w-5 h-5" /> Volver al Menú OPE
            </button>

            {!ordenSeleccionada ? (
              // VISTA 1: LISTA DE BÚSQUEDA
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
                <h1 className="text-2xl font-bold text-gray-800 mb-6">Revisar Órdenes de Producción</h1>
                
                <div className="relative mb-6">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><Search className="h-5 w-5 text-gray-400" /></div>
                  <input
                    type="text"
                    placeholder="Buscar por N° de Orden o Producto..."
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-varflex-blue text-lg"
                  />
                </div>

                <div className="space-y-4">
                  {ordenesFiltradas.map(orden => (
                    <div key={orden.id} className="flex flex-col md:flex-row justify-between items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors gap-4">
                      <div className="flex items-center gap-4 w-full md:w-auto">
                        <div className={`p-3 rounded-lg ${orden.estado === 'COMPLETADA' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'}`}>
                          <FileText className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="font-bold text-gray-800 text-lg">{orden.id}</p>
                          <p className="text-sm text-gray-500">{orden.producto}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                        <div className="text-right">
                          <p className="text-xs text-gray-500">Operador</p>
                          <p className="font-medium text-gray-700">{orden.operador}</p>
                        </div>
                        <button 
                          onClick={() => setOrdenSeleccionada(orden)}
                          className="bg-varflex-blue text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-900 transition-colors"
                        >
                          Ver Detalle
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              // VISTA 2: DETALLE DE LA ORDEN SELECCIONADA
              <div className="space-y-6">
                {/* Cabecera del detalle */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h1 className="text-3xl font-bold text-gray-800">{ordenSeleccionada.id}</h1>
                      <span className={`px-3 py-1 rounded-full text-sm font-bold ${ordenSeleccionada.estado === 'COMPLETADA' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                        {ordenSeleccionada.estado}
                      </span>
                    </div>
                    <p className="text-gray-500 text-lg">{ordenSeleccionada.producto}</p>
                  </div>
                  <div className="flex gap-3">
                    <button onClick={() => setOrdenSeleccionada(null)} className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center gap-2"><ArrowLeft className="w-4 h-4"/> Volver</button>
                    <button className="px-4 py-2 bg-varflex-blue text-white rounded-lg hover:bg-blue-900 flex items-center gap-2"><Download className="w-4 h-4"/> PDF</button>
                  </div>
                </div>

                {/* Grid de Información */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Info General */}
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <h3 className="font-bold text-gray-800 mb-4 border-b pb-2">Información General</h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between"><span className="text-gray-500">Fecha:</span><span className="font-medium">{ordenSeleccionada.fecha}</span></div>
                      <div className="flex justify-between"><span className="text-gray-500">Turno:</span><span className="font-medium">{ordenSeleccionada.turno === 'D' ? 'Diurno' : 'Nocturno'}</span></div>
                      <div className="flex justify-between"><span className="text-gray-500">Operador:</span><span className="font-medium">{ordenSeleccionada.operador}</span></div>
                      <div className="flex justify-between"><span className="text-gray-500">Máquina:</span><span className="font-medium">{ordenSeleccionada.maquina}</span></div>
                      <div className="flex justify-between"><span className="text-gray-500">Horas Efectivas:</span><span className="font-medium">{ordenSeleccionada.horasEfectivas} hrs</span></div>
                    </div>
                  </div>

                  {/* Materia Prima */}
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 md:col-span-2">
                    <h3 className="font-bold text-gray-800 mb-4 border-b pb-2">Consumo de Materia Prima</h3>
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-gray-500 text-left border-b">
                          <th className="pb-2">Material</th>
                          <th className="pb-2 text-right">Planificado</th>
                          <th className="pb-2 text-right">Real</th>
                          <th className="pb-2 text-right">Diferencia</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {['baja', 'lineal', 'colorante'].map((mat) => {
                          const plan = ordenSeleccionada.plan[mat as keyof typeof ordenSeleccionada.plan];
                          const real = ordenSeleccionada.real[mat as keyof typeof ordenSeleccionada.real];
                          const dif = real - plan;
                          return (
                            <tr key={mat}>
                              <td className="py-3 capitalize font-medium text-gray-700">{mat === 'baja' ? 'Polietileno Baja' : mat === 'lineal' ? 'Polietileno Lineal' : 'Colorante'}</td>
                              <td className="py-3 text-right text-gray-500">{plan} kg</td>
                              <td className="py-3 text-right font-bold text-gray-800">{real} kg</td>
                              <td className={`py-3 text-right font-bold ${dif > 0 ? 'text-red-500' : 'text-green-500'}`}>{dif > 0 ? '+' : ''}{dif} kg</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Resumen de Producción y Merma */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 text-center">
                    <p className="text-gray-500 text-sm mb-1">Total Bobinas</p>
                    <p className="text-3xl font-black text-gray-800">{ordenSeleccionada.bobinas.length}</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 text-center">
                    <p className="text-gray-500 text-sm mb-1">Total Producido</p>
                    <p className="text-3xl font-black text-varflex-blue">{ordenSeleccionada.bobinas.reduce((a: number, b: number) => a + b, 0)} <span className="text-lg text-gray-400">kg</span></p>
                  </div>
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 text-center">
                    <p className="text-gray-500 text-sm mb-1 flex items-center justify-center gap-1"><TrendingDown className="w-4 h-4"/> Merma Total</p>
                    <p className="text-3xl font-black text-red-500">12 <span className="text-lg text-gray-400">kg</span></p>
                  </div>
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 text-center">
                    <p className="text-gray-500 text-sm mb-1 flex items-center justify-center gap-1"><Gauge className="w-4 h-4"/> Rendimiento</p>
                    <p className="text-3xl font-black text-green-500">77.7 <span className="text-lg text-gray-400">kg/h</span></p>
                  </div>
                </div>

              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}