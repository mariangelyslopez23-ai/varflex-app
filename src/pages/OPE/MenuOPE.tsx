import { useNavigate } from 'react-router-dom';
import { ArrowLeft, FilePlus, Search, ClipboardList, BarChart3, Database } from 'lucide-react';

export default function MenuOPE() {
  const navigate = useNavigate();

  const opciones = [
    { id: 'crear', titulo: 'Crear OPE', icono: <FilePlus className="w-10 h-10 text-blue-600" />, ruta: '/ope/crear' },
    { id: 'revisar', titulo: 'Revisar OPE', icono: <Search className="w-10 h-10 text-green-600" />, ruta: '/ope/revisar' },
    { id: 'registro', titulo: 'Registro de Datos Diarios', icono: <ClipboardList className="w-10 h-10 text-orange-600" />, ruta: '/ope/registro' },
    { id: 'lista', titulo: 'Ver Lista de Registros', icono: <Database className="w-10 h-10 text-purple-600" />, ruta: '/ope/lista' },
    { id: 'reportes', titulo: 'Reportes OPE', icono: <BarChart3 className="w-10 h-10 text-red-600" />, ruta: '/ope/reportes' },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto">
        
        {/* Botón Volver */}
        <button 
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 text-gray-600 hover:text-varflex-blue font-medium mb-6 text-lg"
        >
          <ArrowLeft className="w-6 h-6" />
          Volver al Menú Principal
        </button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Extrusión - Corte - Sellado</h1>
          <p className="text-gray-500 text-lg mt-1">Gestión de Órdenes de Producción (OPE)</p>
        </div>

        {/* Grid de Opciones */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {opciones.map((op) => (
            <button
              key={op.id}
              onClick={() => navigate(op.ruta)}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 hover:shadow-lg hover:border-varflex-blue transition-all flex flex-col items-center justify-center text-center gap-4 group"
            >
              <div className="bg-gray-50 p-4 rounded-full group-hover:bg-blue-50 transition-colors">
                {op.icono}
              </div>
              <h3 className="text-xl font-bold text-gray-800 group-hover:text-varflex-blue">
                {op.titulo}
              </h3>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}