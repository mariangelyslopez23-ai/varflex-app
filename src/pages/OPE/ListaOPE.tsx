import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, Filter, Eye, Clock, CheckCircle2, AlertCircle, XCircle, TrendingUp, Factory, User, Box } from 'lucide-react';

// --- DATOS SIMULADOS (Luego vendrán de la Base de Datos) ---
const ordenesSimuladas = [
  {
    id: 'OPE-2026-4821',
    fecha: '2026-12-07',
    turno: 'D',
    operador: 'Juan Perez',
    maquina: 'Extrusora 1',
    producto: 'STUCO GRIS 10KG (48x80x9)',
    cliente: 'SUPERMAX',
    metaKg: 500,
    producidoKg: 350,
    estado: 'EN_PROCESO',
  },
  {
    id: 'OPE-2026-9932',
    fecha: '2026-12-07',
    turno: 'N',
    operador: 'Pedro Gomez',
    maquina: 'Extrusora 2',
    producto: 'PEGO GRIS 14KG (48x80x9)',
    cliente: 'PEGOVAL C,A',
    metaKg: 800,
    producidoKg: 800,
    estado: 'COMPLETADA',
  },
  {
    id: 'OPE-2026-7412',
    fecha: '2026-12-06',
    turno: 'D',
    operador: 'Maria Rodriguez',
    maquina: 'Extrusora 1',
    producto: 'CAL 8KG (48X80X9)',
    cliente: 'CAL SANTA BARBARA',
    metaKg: 600,
    producidoKg: 120,
    estado: 'EN_PROCESO',
  },
  {
    id: 'OPE-2026-5561',
    fecha: '2026-12-08',
    turno: 'D',
    operador: 'Sin asignar',
    maquina: 'Extrusora 2',
    producto: 'STUCO BLANCO 10KG (44x80x9)',
    cliente: 'HS C,A',
    metaKg: 750,
    producidoKg: 0,
    estado: 'PENDIENTE',
  },
  {
    id: 'OPE-2026-3398',
    fecha: '2026-12-05',
    turno: 'N',
    operador: 'Juan Perez',
    maquina: 'Extrusora 1',
    producto: 'PEGO GRIS 10KG (44x74x9)',
    cliente: 'TU PEGO',
    metaKg: 400,
    producidoKg: 400,
    estado: 'COMPLETADA',
  },
];

// Configuración visual por estado
const estadosConfig: { [key: string]: any } = {
  PENDIENTE: { label: 'Pendiente', color: 'bg-gray-100 text-gray-700 border-gray-300', icon: <Clock className="w-5 h-5" />, barColor: 'bg-gray-400' },
  EN_PROCESO: { label: 'En Proceso', color: 'bg-blue-100 text-blue-700 border-blue-300', icon: <TrendingUp className="w-5 h-5" />, barColor: 'bg-blue-500' },
  COMPLETADA: { label: 'Completada', color: 'bg-green-100 text-green-700 border-green-300', icon: <CheckCircle2 className="w-5 h-5" />, barColor: 'bg-green-500' },
  CANCELADA: { label: 'Cancelada', color: 'bg-red-100 text-red-700 border-red-300', icon: <XCircle className="w-5 h-5" />, barColor: 'bg-red-500' },
};

export default function ListaOPE() {
  const navigate = useNavigate();

  const [busqueda, setBusqueda] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('TODAS');

  // Filtrar órdenes
  const ordenesFiltradas = ordenesSimuladas.filter(o => {
    const coincideBusqueda = 
      o.id.toLowerCase().includes(busqueda.toLowerCase()) ||
      o.producto.toLowerCase().includes(busqueda.toLowerCase()) ||
      o.operador.toLowerCase().includes(busqueda.toLowerCase());
    
    const coincideEstado = filtroEstado === 'TODAS' || o.estado === filtroEstado;
    
    return coincideBusqueda && coincideEstado;
  });

  // Estadísticas rápidas
  const totalOrdenes = ordenesSimuladas.length;
  const enProceso = ordenesSimuladas.filter(o => o.estado === 'EN_PROCESO').length;
  const completadas = ordenesSimuladas.filter(o => o.estado === 'COMPLETADA').length;
  const pendientes = ordenesSimuladas.filter(o => o.estado === 'PENDIENTE').length;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        
        <button onClick={() => navigate('/ope')} className="flex items-center gap-2 text-gray-600 hover:text-varflex-blue mb-6 text-lg">
          <ArrowLeft className="w-6 h-6" /> Volver al Menú OPE
        </button>

        {/* Encabezado */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Lista de Órdenes (OPE)</h1>
          <p className="text-gray-500 text-lg mt-1">Monitoreo del estado de producción</p>
        </div>

        {/* Tarjetas de Estadísticas */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-varflex-blue">
            <p className="text-sm text-gray-500 font-medium">Total Órdenes</p>
            <p className="text-3xl font-black text-varflex-blue">{totalOrdenes}</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-blue-500">
            <p className="text-sm text-gray-500 font-medium">En Proceso</p>
            <p className="text-3xl font-black text-blue-600">{enProceso}</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-green-500">
            <p className="text-sm text-gray-500 font-medium">Completadas</p>
            <p className="text-3xl font-black text-green-600">{completadas}</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-gray-400">
            <p className="text-sm text-gray-500 font-medium">Pendientes</p>
            <p className="text-3xl font-black text-gray-600">{pendientes}</p>
          </div>
        </div>

        {/* Barra de Búsqueda y Filtros */}
        <div className="bg-white p-4 rounded-xl shadow-sm mb-6 flex flex-col md:flex-row gap-3">
          <div className="flex-1 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Buscar por orden, producto u operador..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-varflex-blue text-lg"
            />
          </div>
          
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-500" />
            <select
              value={filtroEstado}
              onChange={(e) => setFiltroEstado(e.target.value)}
              className="py-3 px-4 border border-gray-300 rounded-lg text-lg bg-white"
            >
              <option value="TODAS">Todas las órdenes</option>
              <option value="PENDIENTE">Pendientes</option>
              <option value="EN_PROCESO">En Proceso</option>
              <option value="COMPLETADA">Completadas</option>
            </select>
          </div>
        </div>

        {/* Lista de Órdenes */}
        <div className="space-y-4">
          {ordenesFiltradas.length === 0 && (
            <div className="bg-white p-10 rounded-xl shadow-sm text-center">
              <AlertCircle className="w-16 h-16 text-gray-300 mx-auto mb-3" />
              <p className="text-xl text-gray-500">No se encontraron órdenes con los filtros aplicados</p>
            </div>
          )}

          {ordenesFiltradas.map((orden) => {
            const porcentaje = orden.metaKg > 0 ? Math.min((orden.producidoKg / orden.metaKg) * 100, 100) : 0;
            const config = estadosConfig[orden.estado] || estadosConfig.PENDIENTE;
            const faltanKg = orden.metaKg - orden.producidoKg;

            return (
              <div 
                key={orden.id} 
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 hover:shadow-md transition-shadow"
              >
                {/* Fila Superior: Orden + Estado */}
                <div className="flex flex-wrap justify-between items-start gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-varflex-blue text-white p-3 rounded-lg">
                      <Factory className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-800">{orden.id}</h3>
                      <p className="text-gray-500">{orden.fecha} • Turno {orden.turno}</p>
                    </div>
                  </div>
                  
                  <div className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 font-bold ${config.color}`}>
                    {config.icon}
                    <span>{config.label}</span>
                  </div>
                </div>

                {/* Información de la Orden */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
                  <div className="flex items-center gap-2">
                    <User className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-gray-500 text-xs">Operador</p>
                      <p className="font-semibold text-gray-800">{orden.operador}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Factory className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-gray-500 text-xs">Máquina</p>
                      <p className="font-semibold text-gray-800">{orden.maquina}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Box className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-gray-500 text-xs">Producto</p>
                      <p className="font-semibold text-gray-800">{orden.producto}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">Cliente</p>
                    <p className="font-semibold text-gray-800">{orden.cliente}</p>
                  </div>
                </div>

                {/* Barra de Progreso */}
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-600">
                      Producción: {orden.producidoKg} Kg / {orden.metaKg} Kg
                    </span>
                    <span className={`text-2xl font-black ${porcentaje === 100 ? 'text-green-600' : 'text-varflex-blue'}`}>
                      {porcentaje.toFixed(0)}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-5 overflow-hidden shadow-inner">
                    <div 
                      className={`h-full ${config.barColor} transition-all duration-500 rounded-full flex items-center justify-end pr-2`}
                      style={{ width: `${porcentaje}%` }}
                    >
                      {porcentaje > 15 && (
                        <span className="text-white text-xs font-bold">{porcentaje.toFixed(0)}%</span>
                      )}
                    </div>
                  </div>
                  <div className="flex justify-between mt-1 text-xs text-gray-500">
                    <span>0 Kg</span>
                    <span className={faltanKg > 0 ? 'text-orange-600 font-medium' : 'text-green-600 font-medium'}>
                      {faltanKg > 0 ? `Faltan: ${faltanKg.toFixed(0)} Kg` : '✅ Meta alcanzada'}
                    </span>
                    <span>{orden.metaKg} Kg</span>
                  </div>
                </div>

                {/* Botón de Acción */}
                <div className="flex justify-end pt-3 border-t border-gray-100">
                  <button 
                    onClick={() => alert(`Ver detalle de: ${orden.id}\n\n(Aquí se abrirá el detalle completo de la orden)`)}
                    className="flex items-center gap-2 bg-varflex-blue text-white px-5 py-2 rounded-lg hover:bg-blue-900 transition-colors font-medium"
                  >
                    <Eye className="w-5 h-5" /> Ver Detalle
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}