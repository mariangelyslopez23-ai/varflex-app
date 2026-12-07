import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Factory, Lock, User, Eye, EyeOff } from 'lucide-react';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if(username !== '' && password !== '') {
      // Guardamos los datos del usuario (simulados por ahora)
      const userData = {
        name: username,
        role: username.toLowerCase() === 'admin' ? 'Administrador' : 'Operador de Planta',
        shift: 'Turno Diurno'
      };
      
      localStorage.setItem('varflex_user', JSON.stringify(userData));
      navigate('/dashboard');
    } else {
      alert("Por favor, ingrese usuario y contraseña");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-varflex-blue to-varflex-teal p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        
        <div className="text-center mb-10">
          <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Factory className="text-varflex-blue w-10 h-10" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800">VARFLEX</h1>
          <p className="text-gray-500 mt-2 text-lg">Sistema de Operaciones</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-gray-700 font-medium mb-2 text-lg">Usuario / Operador</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User className="h-6 w-6 text-gray-400" />
              </div>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-varflex-teal focus:border-transparent text-lg"
                placeholder="Ingrese su usuario"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2 text-lg">Contraseña</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-6 w-6 text-gray-400" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block w-full pl-10 pr-12 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-varflex-teal focus:border-transparent text-lg"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
              >
                {showPassword ? (
                  <EyeOff className="h-6 w-6 text-gray-400 hover:text-gray-600" />
                ) : (
                  <Eye className="h-6 w-6 text-gray-400 hover:text-gray-600" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full flex justify-center py-4 px-4 border border-transparent rounded-xl shadow-sm text-xl font-bold text-white bg-varflex-blue hover:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-varflex-blue transition-colors mt-8"
          >
            INICIAR SESIÓN
          </button>
        </form>

        <div className="mt-8 text-center text-gray-500">
          <p>Varflex Empaques Flexibles &copy; 2026</p>
        </div>
      </div>
    </div>
  );
}