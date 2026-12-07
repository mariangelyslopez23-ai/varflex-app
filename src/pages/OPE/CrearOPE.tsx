import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, FilePlus, Save, Calendar, User, Clock, Box, Hash, Calculator, ShieldCheck } from 'lucide-react';

export default function CrearOPE() {
  const navigate = useNavigate();

  // Generador automático de número de orden
  const generarNumeroOrden = () => {
    const year = new Date().getFullYear();
    const random = Math.floor(1000 + Math.random() * 9000); // 4 dígitos aleatorios
    return `OPE-${year}-${random}`;
  };

  // Estados para los campos del formulario
  const [ordenNum] = useState(generarNumeroOrden());
  const [fecha, setFecha] = useState(new Date().toISOString().split('T')[0]);
  const [turno, setTurno] = useState('D');
  const [operador, setOperador] = useState('');
  const [producto, setProducto] = useState('');
  const [maquina, setMaquina] = useState('');
  const [horaInicio, setHoraInicio] = useState('');
  const [horaFin, setHoraFin] = useState('');
  const [horasEfectivas, setHorasEfectivas] = useState('0.00');

  // Materia Prima Planificada (Llenado por Administrador)
  const [planBaja, setPlanBaja] = useState('');
  const [planLineal, setPlanLineal] = useState('');
  const [planColorante, setPlanColorante] = useState('');

  // Calcular horas efectivas automáticamente cada vez que cambien las horas
  useEffect(() => {
    if (horaInicio && horaFin) {
      const start = new Date(`1970-01-01T${horaInicio}:00`);
      const end = new Date(`1970-01-01T${horaFin}:00`);
      
      let diffMs = end.getTime() - start.getTime();
      
      // Si la hora fin es menor a la inicio, asumimos que cruzó la medianoche (turno nocturno)
      if (diffMs < 0) {
        diffMs += 24 * 60 * 60 * 1000; 
      }

      const diffHrs = diffMs / (1000 * 60 * 60);
      setHorasEfectivas(diffHrs.toFixed(2));
    } else {
      setHorasEfectivas('0.00');
    }
  }, [horaInicio, horaFin]);

  const handleCrear = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Aquí luego conectaremos con la base de datos
    console.log({
      ordenNum, fecha, turno, operador, producto, maquina, 
      horaInicio, horaFin, horasEfectivas,
      planBaja, planLineal, planColorante
    });

    alert(`✅ Orden ${ordenNum} generada.\nPlanificación guardada.`);
    navigate('/ope'); 
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto">
        
        <button 
          onClick={() => navigate('/ope')}
          className="flex items-center gap-2 text-gray-600 hover:text-varflex-blue font-medium mb-6 text-lg"
        >
          <ArrowLeft className="w-6 h-6" /> Volver al Menú OPE
        </button>

        <div className="bg-white rounded-2xl shadow-lg p-8 border-t-8 border-varflex-blue">
          
          <div className="flex items-center gap-4 mb-8">
            <div className="bg-blue-100 p-3 rounded-full">
              <FilePlus className="w-8 h-8 text-varflex-blue" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Crear Nueva OPE</h1>
              <p className="text-gray-500 text-lg">Planificación de Producción</p>
            </div>
          </div>

          <form onSubmit={handleCrear} className="space-y-8">
            
            {/* SECCIÓN 1: DATOS DE LA ORDEN */}
            <div>
              <h2 className="text-xl font-bold text-gray-700 mb-4 border-b pb-2">1. Datos de la Orden y Tiempos</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                
                {/* Número de Orden (Auto-generado) */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2 text-lg">N° de Orden (Auto)</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Hash className="h-5 w-5 text-varflex-blue" />
                    </div>
                    <input
                      type="text"
                      readOnly
                      value={ordenNum}
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl bg-blue-50 text-varflex-blue font-bold text-lg cursor-not-allowed"
                    />
                  </div>
                </div>

                {/* Fecha */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2 text-lg">Fecha</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Calendar className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="date"
                      required
                      value={fecha}
                      onChange={(e) => setFecha(e.target.value)}
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-varflex-blue text-lg"
                    />
                  </div>
                </div>

                {/* Turno */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2 text-lg">Turno</label>
                  <select
                    value={turno}
                    onChange={(e) => setTurno(e.target.value)}
                    className="block w-full py-3 px-4 border border-gray-300 rounded-xl text-lg bg-white"
                  >
                    <option value="D">Diurno (D)</option>
                    <option value="N">Nocturno (N)</option>
                  </select>
                </div>

                {/* Operador */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2 text-lg">Operador</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-gray-400" />
                    </div>
                    <select
                      required
                      value={operador}
                      onChange={(e) => setOperador(e.target.value)}
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl text-lg bg-white"
                    >
                      <option value="">Seleccione operador...</option>
                      <option value="Juan Perez">Juan Perez</option>
                      <option value="Pedro Gomez">Pedro Gomez</option>
                      <option value="Maria Rodriguez">Maria Rodriguez</option>
                    </select>
                  </div>
                </div>

                {/* Máquina */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2 text-lg">Máquina</label>
                  <select
                    required
                    value={maquina}
                    onChange={(e) => setMaquina(e.target.value)}
                    className="block w-full py-3 px-4 border border-gray-300 rounded-xl text-lg bg-white"
                  >
                    <option value="">Seleccione máquina...</option>
                    <option value="Extrusora 1">Extrusora 1</option>
                    <option value="Extrusora 2">Extrusora 2</option>
                  </select>
                </div>

                {/* Producto */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2 text-lg">Producto</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Box className="h-5 w-5 text-gray-400" />
                    </div>
                    <select
                      required
                      value={producto}
                      onChange={(e) => setProducto(e.target.value)}
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl text-lg bg-white"
                    >
                      <option value="">Seleccione producto...</option>
                      <option value="STUCO GRIS 10KG">STUCO GRIS 10KG (48x80x9)</option>
                      <option value="PEGO GRIS 14KG">PEGO GRIS 14KG (48x80x9)</option>
                    </select>
                  </div>
                </div>

                {/* Hora de Inicio */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2 text-lg">Hora de Inicio</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Clock className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="time"
                      required
                      value={horaInicio}
                      onChange={(e) => setHoraInicio(e.target.value)}
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl text-lg"
                    />
                  </div>
                </div>

                {/* Hora de Finalización */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2 text-lg">Hora de Finalización</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Clock className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="time"
                      required
                      value={horaFin}
                      onChange={(e) => setHoraFin(e.target.value)}
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl text-lg"
                    />
                  </div>
                </div>

                {/* Horas Efectivas (Auto-calculado) */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2 text-lg">Horas Efectivas</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Calculator className="h-5 w-5 text-green-600" />
                    </div>
                    <input
                      type="text"
                      readOnly
                      value={`${horasEfectivas} hrs`}
                      className="block w-full pl-10 pr-3 py-3 border border-green-300 rounded-xl bg-green-50 text-green-800 font-bold text-lg cursor-not-allowed"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* SECCIÓN 2: PLANIFICACIÓN DE MATERIA PRIMA */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <ShieldCheck className="w-6 h-6 text-varflex-teal" />
                <h2 className="text-xl font-bold text-gray-700">2. Planificación de Materia Prima (Admin)</h2>
              </div>
              <p className="text-gray-500 mb-6">Ingrese los Kg estimados a utilizar. El operador verá estos valores como referencia en su turno.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Polietileno de Baja (Kg)</label>
                  <input
                    type="number"
                    value={planBaja}
                    onChange={(e) => setPlanBaja(e.target.value)}
                    placeholder="0.00"
                    className="w-full p-3 border border-gray-300 rounded-lg text-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Polietileno Lineal (Kg)</label>
                  <input
                    type="number"
                    value={planLineal}
                    onChange={(e) => setPlanLineal(e.target.value)}
                    placeholder="0.00"
                    className="w-full p-3 border border-gray-300 rounded-lg text-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Colorante / Aditivos (Kg)</label>
                  <input
                    type="number"
                    value={planColorante}
                    onChange={(e) => setPlanColorante(e.target.value)}
                    placeholder="0.00"
                    className="w-full p-3 border border-gray-300 rounded-lg text-lg"
                  />
                </div>
              </div>
            </div>

            {/* Botón de Submit */}
            <div className="pt-6 mt-6 border-t border-gray-200 flex justify-end">
              <button
                type="submit"
                className="flex items-center gap-3 bg-varflex-blue text-white px-10 py-4 rounded-xl text-xl font-bold hover:bg-blue-900 transition-colors shadow-lg"
              >
                <Save className="w-6 h-6" />
                Generar Orden y Planificar
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}