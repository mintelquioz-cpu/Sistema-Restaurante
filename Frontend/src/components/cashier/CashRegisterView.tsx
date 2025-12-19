import { useState } from 'react';
import { DollarSign, Lock, AlertCircle, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { CashRegister } from '../../types/payments';
import { usePayments } from '../../contexts/PaymentContext';

interface CashRegisterViewProps {
  cashRegister: CashRegister;
}

export function CashRegisterView({ cashRegister }: CashRegisterViewProps) {
  const [actualCash, setActualCash] = useState('');
  const [isClosing, setIsClosing] = useState(false);
  const { closeCashRegister } = usePayments();

  const handleCloseCashRegister = () => {
    const cash = parseFloat(actualCash);
    
    if (isNaN(cash) || cash < 0) {
      alert('Por favor ingresa un monto válido');
      return;
    }

    if (!confirm('¿Estás seguro de cerrar la caja? Esta acción no se puede deshacer.')) {
      return;
    }

    setIsClosing(true);
    setTimeout(() => {
      closeCashRegister(cash);
      setIsClosing(false);
    }, 500);
  };

  const difference = actualCash ? parseFloat(actualCash) - cashRegister.expectedCash : 0;
  const isClosed = !!cashRegister.closedAt;

  const formatDateTime = (date: Date) => {
    return new Date(date).toLocaleString('es-CO', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatDuration = () => {
    const start = new Date(cashRegister.openedAt);
    const end = cashRegister.closedAt ? new Date(cashRegister.closedAt) : new Date();
    const diff = end.getTime() - start.getTime();
    const hours = Math.floor(diff / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    return `${hours}h ${minutes}m`;
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-gray-800">Cierre de Caja</h2>
        {isClosed && (
          <span className="bg-red-100 text-red-700 px-4 py-2 rounded-lg">
            Caja Cerrada
          </span>
        )}
      </div>

      {/* Status Card */}
      <div className={`rounded-xl shadow-lg overflow-hidden mb-6 ${
        isClosed ? 'bg-gray-100' : 'bg-gradient-to-r from-green-500 to-green-600'
      }`}>
        <div className="p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Lock className="w-8 h-8" />
              <div>
                <h3 className="text-xl">Caja Registradora</h3>
                <p className="text-sm text-green-100">
                  {cashRegister.cashierName}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-green-100">Duración del Turno</p>
              <p className="text-2xl">{formatDuration()}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-green-100 mb-1">Apertura</p>
              <p className="text-lg">{formatDateTime(cashRegister.openedAt)}</p>
            </div>
            {cashRegister.closedAt && (
              <div>
                <p className="text-sm text-green-100 mb-1">Cierre</p>
                <p className="text-lg">{formatDateTime(cashRegister.closedAt)}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Sales Summary */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-6">
        <h3 className="text-gray-800 mb-4">Resumen de Ventas</h3>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-blue-50 rounded-lg p-4">
            <p className="text-blue-600 text-sm mb-1">Transacciones</p>
            <p className="text-blue-800 text-2xl">{cashRegister.transactionCount}</p>
          </div>
          <div className="bg-green-50 rounded-lg p-4">
            <p className="text-green-600 text-sm mb-1">Total Ventas</p>
            <p className="text-green-800 text-2xl">${cashRegister.totalSales.toLocaleString('es-CO')}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="border border-gray-200 rounded-lg p-4">
            <p className="text-gray-600 text-sm mb-1">Efectivo</p>
            <p className="text-gray-800 text-lg">${cashRegister.totalCash.toLocaleString('es-CO')}</p>
          </div>
          <div className="border border-gray-200 rounded-lg p-4">
            <p className="text-gray-600 text-sm mb-1">Tarjeta</p>
            <p className="text-gray-800 text-lg">${cashRegister.totalCard.toLocaleString('es-CO')}</p>
          </div>
          <div className="border border-gray-200 rounded-lg p-4">
            <p className="text-gray-600 text-sm mb-1">Transferencia</p>
            <p className="text-gray-800 text-lg">${cashRegister.totalTransfer.toLocaleString('es-CO')}</p>
          </div>
          <div className="border border-gray-200 rounded-lg p-4">
            <p className="text-gray-600 text-sm mb-1">QR</p>
            <p className="text-gray-800 text-lg">${cashRegister.totalQR.toLocaleString('es-CO')}</p>
          </div>
        </div>
      </div>

      {/* Cash Reconciliation */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-6">
        <h3 className="text-gray-800 mb-4">Arqueo de Caja</h3>

        <div className="space-y-4 mb-6">
          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <span className="text-gray-600">Monto Inicial</span>
            <span className="text-gray-800 text-lg">${cashRegister.openingAmount.toLocaleString('es-CO')}</span>
          </div>
          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <span className="text-gray-600">Ventas en Efectivo</span>
            <span className="text-green-600 text-lg">+${cashRegister.totalCash.toLocaleString('es-CO')}</span>
          </div>
          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <span className="text-gray-700">Efectivo Esperado</span>
            <span className="text-gray-800 text-xl">${cashRegister.expectedCash.toLocaleString('es-CO')}</span>
          </div>
        </div>

        {!isClosed && (
          <>
            <div className="mb-6">
              <label className="block text-gray-700 mb-2">
                Efectivo Real Contado
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                  $
                </span>
                <input
                  type="number"
                  value={actualCash}
                  onChange={(e) => setActualCash(e.target.value)}
                  placeholder="0"
                  step="1000"
                  min="0"
                  className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-lg"
                  autoFocus
                />
              </div>
            </div>

            {actualCash && (
              <div className={`rounded-lg p-4 mb-6 ${
                difference === 0 
                  ? 'bg-green-50 border border-green-200'
                  : difference > 0
                  ? 'bg-blue-50 border border-blue-200'
                  : 'bg-red-50 border border-red-200'
              }`}>
                <div className="flex items-center gap-3">
                  {difference === 0 ? (
                    <>
                      <Minus className="w-6 h-6 text-green-600" />
                      <div>
                        <p className="text-green-800">Caja Cuadrada</p>
                        <p className="text-green-600 text-sm">No hay diferencia</p>
                      </div>
                    </>
                  ) : difference > 0 ? (
                    <>
                      <TrendingUp className="w-6 h-6 text-blue-600" />
                      <div>
                        <p className="text-blue-800">Sobrante: ${Math.abs(difference).toLocaleString('es-CO')}</p>
                        <p className="text-blue-600 text-sm">Hay más efectivo del esperado</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <TrendingDown className="w-6 h-6 text-red-600" />
                      <div>
                        <p className="text-red-800">Faltante: ${Math.abs(difference).toLocaleString('es-CO')}</p>
                        <p className="text-red-600 text-sm">Falta efectivo en caja</p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-yellow-800 text-sm mb-2">
                    <span className="font-semibold">Importante:</span> Verifica cuidadosamente antes de cerrar
                  </p>
                  <ul className="text-yellow-700 text-sm space-y-1">
                    <li>• Cuenta el efectivo por denominación</li>
                    <li>• Verifica que no haya pagos pendientes</li>
                    <li>• El cierre de caja es irreversible</li>
                  </ul>
                </div>
              </div>
            </div>

            <button
              onClick={handleCloseCashRegister}
              disabled={!actualCash || isClosing}
              className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg transition-colors flex items-center justify-center gap-2 disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              <Lock className="w-5 h-5" />
              <span>{isClosing ? 'Cerrando...' : 'Cerrar Caja'}</span>
            </button>
          </>
        )}

        {isClosed && cashRegister.actualCash !== undefined && (
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-t border-gray-300">
              <span className="text-gray-700">Efectivo Contado</span>
              <span className="text-gray-800 text-xl">${cashRegister.actualCash.toLocaleString('es-CO')}</span>
            </div>
            <div className={`rounded-lg p-4 ${
              cashRegister.difference === 0 
                ? 'bg-green-50 border border-green-200'
                : (cashRegister.difference ?? 0) > 0
                ? 'bg-blue-50 border border-blue-200'
                : 'bg-red-50 border border-red-200'
            }`}>
              <div className="flex items-center gap-3">
                {cashRegister.difference === 0 ? (
                  <>
                    <Minus className="w-6 h-6 text-green-600" />
                    <div>
                      <p className="text-green-800">Caja Cuadrada</p>
                      <p className="text-green-600 text-sm">Sin diferencias</p>
                    </div>
                  </>
                ) : (cashRegister.difference ?? 0) > 0 ? (
                  <>
                    <TrendingUp className="w-6 h-6 text-blue-600" />
                    <div>
                      <p className="text-blue-800">Sobrante: ${Math.abs(cashRegister.difference ?? 0).toLocaleString('es-CO')}</p>
                    </div>
                  </>
                ) : (
                  <>
                    <TrendingDown className="w-6 h-6 text-red-600" />
                    <div>
                      <p className="text-red-800">Faltante: ${Math.abs(cashRegister.difference ?? 0).toLocaleString('es-CO')}</p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
