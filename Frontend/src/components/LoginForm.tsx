import { useState } from 'react';
import { User, LogIn, Lock, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { User as UserType } from '../types/auth';

interface LoginFormProps {
  onLogin: (user: UserType) => void;
  onBackToMenu: () => void;
}

export function LoginForm({ onLogin, onBackToMenu }: LoginFormProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // 1. Petición al Backend PHP
      const response = await fetch("http://localhost/api/login.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          usuario: username,      
          contrasena: password    
        }),
      });

      const data = await response.json();

      if (data.success === 1) {
        
        // --- CORRECCIÓN FINAL: ROLES EN ESPAÑOL ---
        // Deben coincidir EXACTAMENTE con las llaves de roleConfig en DashboardPlaceholder.tsx
        
        let rolTexto = 'mesero'; 

        switch (Number(data.user.rol)) {
            case 1:
                rolTexto = 'mesero';       // Antes era 'waiter', ahora coincide con tu Dashboard
                break;
            case 2:
                rolTexto = 'cocinero';     // Antes 'kitchen'
                break;
            case 3:
                rolTexto = 'cajero';       // Antes 'cashier'
                break;
            case 4:
                rolTexto = 'administrador'; // Antes 'admin'
                break;
            default:
                rolTexto = 'mesero';
        }

        const userLoggedIn: UserType = {
          id: data.user.id,
          username: username,
          name: data.user.nombre,
          role: rolTexto as any, // TypeScript ahora estará feliz porque coincide con tus tipos
          isActive: true,
          email: "" // Agrego campo vacío por si tu tipo User lo requiere
        };

        onLogin(userLoggedIn);

      } else {
        setError(data.mensaje || 'Usuario o contraseña incorrectos');
      }

    } catch (err) {
      console.error(err);
      setError('Error de conexión. Revisa que XAMPP esté encendido.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1d2c3c] to-[#2a3f54] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#c9b079] to-[#d4c08f] p-6">
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="bg-white p-3 rounded-full">
              <LogIn className="w-8 h-8 text-[#1d2c3c]" />
            </div>
          </div>
          <h1 className="text-center text-white">Acceso de Trabajadores</h1>
          <p className="text-center text-white/90 text-sm mt-1">Mariscos del Puerto</p>
        </div>

        {/* Form */}
        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Username */}
            <div>
              <label htmlFor="username" className="block text-sm text-gray-700 mb-2">
                Usuario
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c9b079] focus:border-transparent"
                  placeholder="Ingrese su usuario"
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm text-gray-700 mb-2">
                Contraseña
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c9b079] focus:border-transparent"
                  placeholder="Ingrese su contraseña"
                  required
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  disabled={isLoading}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-start gap-2">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#c9b079] hover:bg-[#b39d67] text-white py-3 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Verificando...</span>
                </>
              ) : (
                <>
                  <LogIn className="w-5 h-5" />
                  <span>Iniciar Sesión</span>
                </>
              )}
            </button>
          </form>

          {/* Back to Menu */}
          <button
            onClick={onBackToMenu}
            className="w-full mt-4 text-gray-600 hover:text-[#c9b079] py-2 text-sm transition-colors"
            disabled={isLoading}
          >
            ← Volver al menú público
          </button>

          {/* Demo Credentials */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center mb-3">Usuarios de tu Base de Datos:</p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-gray-600">Mesero:</p>
                <p className="text-gray-800">mesero1 / 1234</p>
              </div>
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-gray-600">Cocina:</p>
                <p className="text-gray-800">cocinero1 / 1234</p>
              </div>
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-gray-600">Caja:</p>
                <p className="text-gray-800">cajero1 / 1234</p>
              </div>
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-gray-600">Admin:</p>
                <p className="text-gray-800">admin1 / 1234</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}