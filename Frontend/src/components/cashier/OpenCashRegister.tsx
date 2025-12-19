import { useState } from 'react';
import { DollarSign, LogOut, Lock } from 'lucide-react';
import { User } from '../../types/auth';
import { usePayments } from '../../contexts/PaymentContext';

interface OpenCashRegisterProps {
  user: User;
  onLogout: () => void;
}

export function OpenCashRegister({ user, onLogout }: OpenCashRegisterProps) {
  const [openingAmount, setOpeningAmount] = useState('');
  const { openCashRegister } = usePayments();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(openingAmount);
    
    if (isNaN(amount) || amount < 0) {
      alert('Por favor ingresa un monto válido');
      return;
    }

    openCashRegister(user.id, user.name, amount);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100">
      {/* Header */}
      <header className="bg-[#1d2c3c] shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-green-500 p-2 rounded-lg">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-white text-lg">Panel de Caja</h1>
                <p className="text-[#c9b079] text-sm">{user.name}</p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Cerrar Sesión</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto px-4 py-12">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Icon */}
          <div className="bg-gradient-to-r from-green-500 to-green-600 p-8 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-4">
              <Lock className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-white text-2xl mb-2">Apertura de Caja</h2>
            <p className="text-green-100">
              Ingresa el monto inicial para comenzar el turno
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-8">
            <div className="mb-6">
              <label className="block text-gray-700 mb-2">
                Monto Inicial (COP)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                  $
                </span>
                <input
                  type="number"
                  value={openingAmount}
                  onChange={(e) => setOpeningAmount(e.target.value)}
                  placeholder="0"
                  step="1000"
                  min="0"
                  className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-lg"
                  required
                  autoFocus
                />
              </div>
              <p className="text-gray-500 text-sm mt-2">
                Este es el dinero físico con el que inicias tu turno
              </p>
            </div>

            {/* Info Box */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <h4 className="text-blue-800 mb-2">Recomendaciones:</h4>
              <ul className="text-blue-700 text-sm space-y-1">
                <li>• Cuenta cuidadosamente el efectivo inicial</li>
                <li>• Verifica que tengas cambio suficiente</li>
                <li>• Registra billetes y monedas por denominación</li>
              </ul>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <button
                type="submit"
                className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <DollarSign className="w-5 h-5" />
                <span>Abrir Caja</span>
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
