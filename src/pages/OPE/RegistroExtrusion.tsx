import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, PlusCircle, Trash2, ClipboardList, AlertTriangle, PackageCheck, Clock, TrendingDown, Gauge } from 'lucide-react';

// --- DATOS SIMULADOS (Luego vendrán de la Base de Datos) ---
const ordenesSimuladas = [
  {
    id: 'OPE-2026-4821',
    fecha: '2026-12-07',
    turno: 'D',
    operador: 'Juan Perez',
    maquina: 'Extrusora 1',
    producto: 'STUCO GRIS 10KG (48x80x9)',
    horaInicio: '08:00',
    horaFin: '17:00',
    planBaja: 500,
    planLineal: 200,
    planColorante: 15,
  },
  {
    id: 'OPE-2026-9932',
    fecha: '2026-12-07',
    turno: 'N',
    operador: 'Pedro Gomez',
    maquina: 'Extrusora 2',
    producto: 'PEGO GRIS 14KG (48x80x9)',
    horaInicio: '20:00',
    horaFin: '04:00',
    planBaja: 800,
    planLineal: 300,
    planColorante: 20,
  }
];

// Interfaz para cada registro por hora
interface MaterialRow {
  id: number;
  hora: string;
  bajaKg: string;
  bajaMarca: string;
  linealKg: string;
  linealMarca: string;
  coloranteKg: string;
  coloranteMarca: string;
  mezclaAdicional: string;
  extrusoraKg: string;
}

export default function RegistroExtrusion() {
  const navigate = useNavigate();

  const [ordenSeleccionadaId, setOrdenSeleccionadaId] = useState('');
  const [ordenData, setOrdenData] = useState<any>(null);
  const [horasEfectivas, setHorasEfectivas] = useState('0.00');

  // Registros de material por hora
  const [materialRows, setMaterialRows] = useState<MaterialRow[]>([
    { id: 1, hora: '08:00', bajaKg: '', bajaMarca: '', linealKg: '', linealMarca: '', coloranteKg: '', coloranteMarca: '', mezclaAdicional: '', extrusoraKg: '' }
  ]);

  // Bobinas
  const [bobinas, setBobinas] = useState([{ id: 1, peso: '' }]);

  // Cargar orden seleccionada
  useEffect(() => {
    if (ordenSeleccionadaId) {
      const encontrada = ordenesSimuladas.find(o => o.id === ordenSeleccionadaId);
      if (encontrada) {
        setOrdenData(encontrada);
        // Calcular horas efectivas de la orden
        const start = new Date(`1970-01-01T${encontrada.horaInicio}:00`);
        const end = new Date(`1970-01-01T${encontrada.horaFin}:00`);
        let diffMs = end.getTime() - start.getTime();
        if (diffMs < 0) diffMs += 24 * 60 * 60 * 1000;
        setHorasEfectivas((diffMs / (1000 * 60 * 60)).toFixed(2));
      }
    } else {
      setOrdenData(null);
      setHorasEfectivas('0.00');
    }
  }, [ordenSeleccionadaId]);

  // Funciones Material
  const agregarHora = () => {
    setMaterialRows([...materialRows, {
      id: Date.now(), hora: '', bajaKg: '', bajaMarca: '', linealKg: '', linealMarca: '', coloranteKg: '', coloranteMarca: '', mezclaAdicional: '', extrusoraKg: ''
    }]);
  };

  const eliminarHora = (id: number) => {
    if (materialRows.length > 1) setMaterialRows(materialRows.filter(r => r.id !== id));
  };

  const actualizarMaterial = (id: number, campo: keyof MaterialRow, valor: string) => {
    setMaterialRows(materialRows.map(r => r.id === id ? { ...r, [campo]: valor } : r));
  };

  // Funciones Bobinas
  const agregarBobina = () => setBobinas([...bobinas, { id: Date.now(), peso: '' }]);
  const eliminarBobina = (id: number) => {
    if (bobinas.length > 1) setBobinas(bobinas.filter(b => b.id !== id));
  };
  const actualizarPesoBobina = (id: number, peso: string) => {
    setBobinas(bobinas.map(b => b.id === id ? { ...b, peso } : b));
  };

  // ===== CÁLCULOS AUTOMÁTICOS =====
  const toNum = (val: string) => parseFloat(val) || 0;

  // Totales por materiales
  const totalBaja = materialRows.reduce((acc, r) => acc + toNum(r.bajaKg), 0);
  const totalLineal = materialRows.reduce((acc, r) => acc + toNum(r.linealKg), 0);
  const totalColorante = materialRows.reduce((acc, r) => acc + toNum(r.coloranteKg), 0);
  const totalMezclaAdicional = materialRows.reduce((acc, r) => acc + toNum(r.mezclaAdicional), 0);
  
  // Total agregado a la mezcladora (suma de todos los materiales)
  const totalMezcladora = totalBaja + totalLineal + totalColorante + totalMezclaAdicional;
  
  // Total agregado a la extrusora (lo que efectivamente entró a la máquina)
  const totalExtrusora = materialRows.reduce((acc, r) => acc + toNum(r.extrusoraKg), 0);

  // Total Bobinas
  const totalBobinas = bobinas.reduce((acc, b) => acc + toNum(b.peso), 0);

  // MERMA = Material que entró a la extrusora - Material que salió en bobinas
  const mermaTotal = totalExtrusora - totalBobinas;
  const porcentajeMerma = totalExtrusora > 0 ? (mermaTotal / totalExtrusora) * 100 : 0;
  
  // Material que quedó en la mezcladora (no pasó a extrusora)
  const remanenteMezcladora = totalMezcladora - totalExtrusora;

  // Rendimiento
  const kgPorHora = toNum(horasEfectivas) > 0 ? totalBobinas / toNum(horasEfectivas) : 0;

  const handleGuardar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ordenData) return alert("Por favor, seleccione una orden primero.");
    if (totalExtrusora === 0) return alert("Debe registrar al menos el material agregado a la extrusora.");

    console.log({
      orden: ordenData.id,
      fecha: ordenData.fecha,
      turno: ordenData.turno,
      operador: ordenData.operador,
      maquina: ordenData.maquina,
      producto: ordenData.producto,
      horasEfectivas,
      registrosMaterial: materialRows,
      totales: {
        totalBaja, totalLineal, totalColorante, totalMezclaAdicional,
        totalMezcladora, totalExtrusora, totalBobinas,
        mermaTotal, porcentajeMerma, kgPorHora
      },
      bobinas: bobinas.map(b => ({ peso: b.peso }))
    });

    alert(`✅ Registro guardado.\n\nTotal Bobinas: ${totalBobinas.toFixed(2)} Kg\nMerma: ${mermaTotal.toFixed(2)} Kg (${porcentajeMerma.toFixed(2)}%)\nRendimiento: ${kgPorHora.toFixed(2)} Kg/h`);
    navigate('/ope');
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        
        <button onClick={() => navigate('/ope')} className="flex items-center gap-2 text-gray-600 hover:text-varflex-blue mb-6 text-lg">
          <ArrowLeft className="w-6 h-6" /> Volver al Menú OPE
        </button>

        <div className="bg-white rounded-2xl shadow-lg p-8 border-t-8 border-varflex-teal">
          
          <div className="flex items-center gap-4 mb-8">
            <div className="bg-teal-100 p-3 rounded-full">
              <ClipboardList className="w-8 h-8 text-varflex-teal" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Registro Diario - Operador</h1>
              <p className="text-gray-500 text-lg">Seleccione su orden y registre el consumo de materiales</p>
            </div>
          </div>

          <form onSubmit={handleGuardar} className="space-y-8">
            
            {/* SELECCIÓN DE ORDEN */}
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
              <label className="block text-xl font-bold text-gray-800 mb-3">Seleccione la Orden de Producción (OPE)</label>
              <select
                required
                value={ordenSeleccionadaId}
                onChange={(e) => setOrdenSeleccionadaId(e.target.value)}
                className="block w-full py-4 px-4 border-2 border-varflex-teal rounded-xl text-xl bg-white font-bold text-gray-800 focus:ring-4 focus:ring-teal-200"
              >
                <option value="">-- Toque aquí para buscar su orden --</option>
                {ordenesSimuladas.map(o => (
                  <option key={o.id} value={o.id}>{o.id} - {o.producto}</option>
                ))}
              </select>
            </div>

            {ordenData && (
              <div className="space-y-8">
                
                {/* DATOS DE LA ORDEN (SOLO LECTURA) */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 bg-blue-50 p-4 rounded-xl border border-blue-100">
                  <div>
                    <p className="text-sm text-gray-500">Turno</p>
                    <p className="font-bold text-lg text-gray-800">{ordenData.turno === 'D' ? 'Diurno' : 'Nocturno'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Operador</p>
                    <p className="font-bold text-lg text-gray-800">{ordenData.operador}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Máquina</p>
                    <p className="font-bold text-lg text-gray-800">{ordenData.maquina}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Fecha</p>
                    <p className="font-bold text-lg text-gray-800">{ordenData.fecha}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Horas Efectivas</p>
                    <p className="font-bold text-lg text-varflex-teal">{horasEfectivas} hrs</p>
                  </div>
                </div>

                {/* REGISTRO DE MATERIALES POR HORA */}
                <div className="bg-orange-50 p-6 rounded-xl border border-orange-100">
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-2">
                      <PackageCheck className="w-6 h-6 text-orange-600" />
                      <h2 className="text-xl font-bold text-orange-800">Consumo de Materia Prima por Hora</h2>
                    </div>
                    <button type="button" onClick={agregarHora} className="flex items-center gap-2 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors font-medium">
                      <PlusCircle className="w-5 h-5" /> Agregar Hora
                    </button>
                  </div>

                  <div className="space-y-4">
                    {materialRows.map((row, index) => {
                      const totalRowMezcladora = toNum(row.bajaKg) + toNum(row.linealKg) + toNum(row.coloranteKg) + toNum(row.mezclaAdicional);
                      
                      return (
                        <div key={row.id} className="bg-white p-4 rounded-xl shadow-sm border border-orange-200">
                          <div className="flex justify-between items-center mb-3">
                            <div className="flex items-center gap-3">
                              <span className="bg-orange-100 text-orange-800 font-bold px-3 py-1 rounded-lg">Registro #{index + 1}</span>
                              <div className="flex items-center gap-2">
                                <Clock className="w-5 h-5 text-gray-400" />
                                <input
                                  type="time"
                                  value={row.hora}
                                  onChange={e => actualizarMaterial(row.id, 'hora', e.target.value)}
                                  className="p-2 border border-gray-300 rounded-lg font-medium"
                                />
                              </div>
                            </div>
                            <button type="button" onClick={() => eliminarHora(row.id)} className="text-red-400 hover:text-red-600 p-2">
                              <Trash2 className="w-6 h-6" />
                            </button>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                            {/* Polietileno de Baja */}
                            <div className="bg-blue-50 p-3 rounded-lg">
                              <label className="block text-xs font-bold text-blue-800 mb-1">Polietileno Baja</label>
                              <input type="number" placeholder="Kg" value={row.bajaKg} onChange={e => actualizarMaterial(row.id, 'bajaKg', e.target.value)} className="w-full p-2 mb-1 border border-blue-300 rounded text-lg font-bold" />
                              <input type="text" placeholder="Marca / Proveedor" value={row.bajaMarca} onChange={e => actualizarMaterial(row.id, 'bajaMarca', e.target.value)} className="w-full p-2 border border-blue-300 rounded text-sm" />
                            </div>

                            {/* Polietileno Lineal */}
                            <div className="bg-green-50 p-3 rounded-lg">
                              <label className="block text-xs font-bold text-green-800 mb-1">Polietileno Lineal</label>
                              <input type="number" placeholder="Kg" value={row.linealKg} onChange={e => actualizarMaterial(row.id, 'linealKg', e.target.value)} className="w-full p-2 mb-1 border border-green-300 rounded text-lg font-bold" />
                              <input type="text" placeholder="Marca / Proveedor" value={row.linealMarca} onChange={e => actualizarMaterial(row.id, 'linealMarca', e.target.value)} className="w-full p-2 border border-green-300 rounded text-sm" />
                            </div>

                            {/* Colorante */}
                            <div className="bg-purple-50 p-3 rounded-lg">
                              <label className="block text-xs font-bold text-purple-800 mb-1">Colorante / Aditivo</label>
                              <input type="number" placeholder="Kg" value={row.coloranteKg} onChange={e => actualizarMaterial(row.id, 'coloranteKg', e.target.value)} className="w-full p-2 mb-1 border border-purple-300 rounded text-lg font-bold" />
                              <input type="text" placeholder="Tipo / Marca" value={row.coloranteMarca} onChange={e => actualizarMaterial(row.id, 'coloranteMarca', e.target.value)} className="w-full p-2 border border-purple-300 rounded text-sm" />
                            </div>

                            {/* Mezcla Adicional */}
                            <div className="bg-yellow-50 p-3 rounded-lg">
                              <label className="block text-xs font-bold text-yellow-800 mb-1">Mezcla Turno Anterior</label>
                              <input type="number" placeholder="Kg remanentes" value={row.mezclaAdicional} onChange={e => actualizarMaterial(row.id, 'mezclaAdicional', e.target.value)} className="w-full p-2 mb-1 border border-yellow-300 rounded text-lg font-bold" />
                              <p className="text-xs text-yellow-700 mt-1">Mezclas remanentes del turno anterior</p>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-3 mt-3">
                            <div className="bg-gray-100 p-3 rounded-lg">
                              <label className="block text-xs font-bold text-gray-700 mb-1">Total a Mezcladora (Auto)</label>
                              <p className="text-2xl font-bold text-gray-800">{totalRowMezcladora.toFixed(2)} Kg</p>
                            </div>
                            <div className="bg-red-50 p-3 rounded-lg">
                              <label className="block text-xs font-bold text-red-800 mb-1">Kg Agregados a Extrusora</label>
                              <input type="number" placeholder="Kg a extrusora" value={row.extrusoraKg} onChange={e => actualizarMaterial(row.id, 'extrusoraKg', e.target.value)} className="w-full p-2 border-2 border-red-300 rounded text-2xl font-bold text-red-800" />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* TOTALES DEL TURNO */}
                  <div className="mt-6 bg-white p-4 rounded-xl border-2 border-orange-300">
                    <h3 className="font-bold text-orange-800 mb-3 text-lg">Totales del Turno</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                      <div className="flex justify-between bg-gray-50 p-2 rounded"><span>Total Baja:</span><span className="font-bold">{totalBaja.toFixed(2)} Kg</span></div>
                      <div className="flex justify-between bg-gray-50 p-2 rounded"><span>Total Lineal:</span><span className="font-bold">{totalLineal.toFixed(2)} Kg</span></div>
                      <div className="flex justify-between bg-gray-50 p-2 rounded"><span>Total Colorante:</span><span className="font-bold">{totalColorante.toFixed(2)} Kg</span></div>
                      <div className="flex justify-between bg-gray-50 p-2 rounded"><span>Total Mezcla Ant.:</span><span className="font-bold">{totalMezclaAdicional.toFixed(2)} Kg</span></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
                      <div className="flex justify-between items-center bg-orange-100 p-3 rounded-lg">
                        <span className="font-bold text-orange-800">Total Agregado a Mezcladora:</span>
                        <span className="text-xl font-bold text-orange-900">{totalMezcladora.toFixed(2)} Kg</span>
                      </div>
                      <div className="flex justify-between items-center bg-red-100 p-3 rounded-lg">
                        <span className="font-bold text-red-800">Total Agregado a Extrusora:</span>
                        <span className="text-xl font-bold text-red-900">{totalExtrusora.toFixed(2)} Kg</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* PRODUCCIÓN DE BOBINAS */}
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-green-800">Producción de Bobinas (Kg)</h2>
                    <button type="button" onClick={agregarBobina} className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium">
                      <PlusCircle className="w-5 h-5" /> Agregar Bobina
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {bobinas.map((bobina, index) => (
                      <div key={bobina.id} className="flex items-center gap-3 bg-white p-3 rounded-lg shadow-sm border border-green-200">
                        <span className="font-bold text-gray-500 w-8 bg-gray-100 text-center rounded py-1">#{index + 1}</span>
                        <input 
                          type="number" 
                          value={bobina.peso} 
                          onChange={e => actualizarPesoBobina(bobina.id, e.target.value)}
                          placeholder="Peso en Kg"
                          className="flex-1 p-2 border-b-2 border-gray-300 focus:border-green-500 focus:outline-none text-lg font-medium"
                        />
                        <button type="button" onClick={() => eliminarBobina(bobina.id)} className="text-red-400 hover:text-red-600 p-2">
                          <Trash2 className="w-6 h-6" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 pt-4 border-t border-green-200 flex justify-end items-center gap-4 bg-white p-4 rounded-lg">
                    <span className="text-lg font-medium text-gray-700">Total Producido:</span>
                    <span className="text-4xl font-black text-green-600">{totalBobinas.toFixed(2)} Kg</span>
                  </div>
                </div>

                {/* RESUMEN FINAL: MERMA Y RENDIMIENTO */}
                <div className="bg-gradient-to-r from-red-50 to-orange-50 p-6 rounded-xl border-2 border-red-200">
                  <h2 className="text-2xl font-bold text-red-800 mb-4 flex items-center gap-2">
                    <TrendingDown className="w-7 h-7" /> Resumen Final del Turno
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Merma */}
                    <div className="bg-white p-5 rounded-xl shadow-sm border border-red-200">
                      <p className="text-sm text-gray-500 mb-1">Merma del Proceso</p>
                      <p className={`text-3xl font-black ${mermaTotal > 0 ? 'text-red-600' : 'text-green-600'}`}>
                        {mermaTotal.toFixed(2)} Kg
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        (Extrusora - Bobinas)
                      </p>
                    </div>

                    {/* Porcentaje */}
                    <div className="bg-white p-5 rounded-xl shadow-sm border border-red-200">
                      <p className="text-sm text-gray-500 mb-1">% de Merma</p>
                      <p className={`text-3xl font-black ${porcentajeMerma > 5 ? 'text-red-600' : 'text-green-600'}`}>
                        {porcentajeMerma.toFixed(2)} %
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        {porcentajeMerma > 5 ? '⚠️ Por encima del estándar' : '✅ Dentro del estándar'}
                      </p>
                    </div>

                    {/* Rendimiento */}
                    <div className="bg-white p-5 rounded-xl shadow-sm border border-blue-200">
                      <p className="text-sm text-gray-500 mb-1 flex items-center gap-1"><Gauge className="w-4 h-4"/> Rendimiento</p>
                      <p className="text-3xl font-black text-blue-600">
                        {kgPorHora.toFixed(2)} Kg/h
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        Basado en {horasEfectivas} hrs efectivas
                      </p>
                    </div>
                  </div>

                  {/* Remanente en mezcladora */}
                  <div className="mt-4 bg-yellow-100 p-3 rounded-lg flex justify-between items-center">
                    <span className="font-bold text-yellow-800 flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5" /> Mezcla Remanente (queda en mezcladora):
                    </span>
                    <span className="text-xl font-bold text-yellow-900">{remanenteMezcladora.toFixed(2)} Kg</span>
                  </div>
                </div>

                {/* BOTÓN GUARDAR */}
                <div className="flex justify-end pt-4">
                  <button type="submit" className="flex items-center gap-3 bg-varflex-teal text-white px-10 py-4 rounded-xl text-xl font-bold hover:bg-teal-800 transition-colors shadow-lg w-full md:w-auto justify-center">
                    <Save className="w-6 h-6" /> Guardar Registro del Turno
                  </button>
                </div>

              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}