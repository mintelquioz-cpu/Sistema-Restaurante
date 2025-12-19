import { CreditCard, Banknote, Smartphone, QrCode, Receipt } from 'lucide-react';
import { Payment } from '../../types/payments';

interface PaymentHistoryProps {
  payments: Payment[];
}

export function PaymentHistory({ payments }: PaymentHistoryProps) {
  const getMethodIcon = (method: Payment['method']) => {
    switch (method) {
      case 'efectivo':
        return <Banknote className="w-5 h-5" />;
      case 'tarjeta':
        return <CreditCard className="w-5 h-5" />;
      case 'transferencia':
        return <Smartphone className="w-5 h-5" />;
      case 'qr':
        return <QrCode className="w-5 h-5" />;
    }
  };

  const getMethodColor = (method: Payment['method']) => {
    switch (method) {
      case 'efectivo':
        return 'bg-green-100 text-green-700';
      case 'tarjeta':
        return 'bg-blue-100 text-blue-700';
      case 'transferencia':
        return 'bg-purple-100 text-purple-700';
      case 'qr':
        return 'bg-orange-100 text-orange-700';
    }
  };

  const getMethodLabel = (method: Payment['method']) => {
    switch (method) {
      case 'efectivo':
        return 'Efectivo';
      case 'tarjeta':
        return 'Tarjeta';
      case 'transferencia':
        return 'Transferencia';
      case 'qr':
        return 'QR';
    }
  };

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('es-CO', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Ordenar pagos por más reciente
  const sortedPayments = [...payments].sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  if (payments.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md p-12 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-4">
          <Receipt className="w-10 h-10 text-gray-400" />
        </div>
        <h3 className="text-gray-800 mb-2">No hay transacciones registradas</h3>
        <p className="text-gray-600">
          Los pagos procesados hoy aparecerán aquí
        </p>
      </div>
    );
  }

  // Calcular totales por método
  const totals = {
    efectivo: payments.filter(p => p.method === 'efectivo').reduce((sum, p) => sum + p.amount, 0),
    tarjeta: payments.filter(p => p.method === 'tarjeta').reduce((sum, p) => sum + p.amount, 0),
    transferencia: payments.filter(p => p.method === 'transferencia').reduce((sum, p) => sum + p.amount, 0),
    qr: payments.filter(p => p.method === 'qr').reduce((sum, p) => sum + p.amount, 0)
  };

  const grandTotal = payments.reduce((sum, p) => sum + p.amount, 0);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-gray-800">Historial de Pagos - Hoy</h2>
        <span className="text-gray-600">
          {payments.length} {payments.length === 1 ? 'transacción' : 'transacciones'}
        </span>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg p-4 shadow-md">
          <div className="flex items-center gap-2 mb-2">
            <Banknote className="w-5 h-5 text-green-600" />
            <span className="text-gray-600 text-sm">Efectivo</span>
          </div>
          <p className="text-green-600 text-xl">${totals.efectivo.toLocaleString('es-CO')}</p>
        </div>
        <div className="bg-white rounded-lg p-4 shadow-md">
          <div className="flex items-center gap-2 mb-2">
            <CreditCard className="w-5 h-5 text-blue-600" />
            <span className="text-gray-600 text-sm">Tarjeta</span>
          </div>
          <p className="text-blue-600 text-xl">${totals.tarjeta.toLocaleString('es-CO')}</p>
        </div>
        <div className="bg-white rounded-lg p-4 shadow-md">
          <div className="flex items-center gap-2 mb-2">
            <Smartphone className="w-5 h-5 text-purple-600" />
            <span className="text-gray-600 text-sm">Transferencia</span>
          </div>
          <p className="text-purple-600 text-xl">${totals.transferencia.toLocaleString('es-CO')}</p>
        </div>
        <div className="bg-white rounded-lg p-4 shadow-md">
          <div className="flex items-center gap-2 mb-2">
            <QrCode className="w-5 h-5 text-orange-600" />
            <span className="text-gray-600 text-sm">QR</span>
          </div>
          <p className="text-orange-600 text-xl">${totals.qr.toLocaleString('es-CO')}</p>
        </div>
      </div>

      {/* Total */}
      <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg p-6 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-green-100 mb-1">Total Recaudado Hoy</p>
            <p className="text-4xl">${grandTotal.toLocaleString('es-CO')}</p>
          </div>
          <Receipt className="w-16 h-16 text-white/30" />
        </div>
      </div>

      {/* Transaction List */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                  Hora
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                  Mesa
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                  Pedido
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                  Método
                </th>
                <th className="px-6 py-3 text-right text-xs text-gray-600 uppercase tracking-wider">
                  Monto
                </th>
                <th className="px-6 py-3 text-right text-xs text-gray-600 uppercase tracking-wider">
                  Cambio
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {sortedPayments.map((payment) => (
                <tr key={payment.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {formatTime(payment.createdAt)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                    Mesa {payment.tableNumber}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 font-mono">
                    #{payment.orderId.slice(0, 8).toUpperCase()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm ${getMethodColor(payment.method)}`}>
                      {getMethodIcon(payment.method)}
                      <span>{getMethodLabel(payment.method)}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-800">
                    ${payment.amount.toLocaleString('es-CO')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-600">
                    {payment.changeAmount !== undefined 
                      ? `$${payment.changeAmount.toLocaleString('es-CO')}`
                      : '-'
                    }
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
