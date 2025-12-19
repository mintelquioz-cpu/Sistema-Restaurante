import { useState } from 'react';
import { X, DollarSign, CreditCard, Smartphone, QrCode, Banknote } from 'lucide-react';
import { Order } from '../../types/orders';
import { User } from '../../types/auth';
import { PaymentMethod, Payment } from '../../types/payments';
import { useOrders } from '../../contexts/OrderContext';
import { usePayments } from '../../contexts/PaymentContext';

interface PaymentModalProps {
  order: Order;
  cashier: User;
  onClose: () => void;
}

export function PaymentModal({ order, cashier, onClose }: PaymentModalProps) {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('efectivo');
  const [receivedAmount, setReceivedAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  
  const { updatePaymentStatus } = useOrders();
  const { addPayment } = usePayments();

  const paymentMethods = [
    { id: 'efectivo' as PaymentMethod, label: 'Efectivo', icon: Banknote, color: 'green' },
    { id: 'tarjeta' as PaymentMethod, label: 'Tarjeta', icon: CreditCard, color: 'blue' },
    { id: 'transferencia' as PaymentMethod, label: 'Transferencia', icon: Smartphone, color: 'purple' },
    { id: 'qr' as PaymentMethod, label: 'QR', icon: QrCode, color: 'orange' }
  ];

  const received = parseFloat(receivedAmount) || 0;
  const change = received - order.total;

  const handleProcessPayment = () => {
    // Validaciones
    if (selectedMethod === 'efectivo') {
      if (received < order.total) {
        alert('El monto recibido es menor al total de la cuenta');
        return;
      }
    }

    setIsProcessing(true);

    // Crear registro de pago
    const payment: Payment = {
      id: `PAY-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      orderId: order.id,
      tableNumber: order.tableNumber,
      amount: order.total,
      method: selectedMethod,
      cashierId: cashier.id,
      cashierName: cashier.name,
      createdAt: new Date(),
      receivedAmount: selectedMethod === 'efectivo' ? received : undefined,
      changeAmount: selectedMethod === 'efectivo' ? change : undefined
    };

    // Agregar pago
    addPayment(payment);

    // Actualizar estado del pedido
    updatePaymentStatus(order.id, 'pagado');

    // Mostrar confirmación
    setTimeout(() => {
      alert(`Pago procesado exitosamente\n${selectedMethod === 'efectivo' && change > 0 ? `Cambio: $${change.toLocaleString('es-CO')}` : ''}`);
      setIsProcessing(false);
      onClose();
    }, 500);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 sticky top-0">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl mb-1">Procesar Pago</h2>
              <p className="text-green-100 text-sm">Mesa {order.tableNumber} - Pedido #{order.id.slice(0, 8).toUpperCase()}</p>
            </div>
            <button
              onClick={onClose}
              className="bg-white/20 hover:bg-white/30 p-2 rounded-lg transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="p-6">
          {/* Order Summary */}
          <div className="mb-6">
            <h3 className="text-gray-800 mb-3">Resumen de la Cuenta</h3>
            <div className="bg-gray-50 rounded-lg p-4 space-y-2">
              {order.items.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-gray-600">
                    {item.quantity}x {item.dishName}
                  </span>
                  <span className="text-gray-800">
                    ${(item.price * item.quantity).toLocaleString('es-CO')}
                  </span>
                </div>
              ))}
              <div className="border-t border-gray-300 pt-2 mt-2">
                <div className="flex items-center justify-between">
                  <span className="text-gray-800">Total</span>
                  <span className="text-[#c9b079] text-2xl">
                    ${order.total.toLocaleString('es-CO')}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Method Selection */}
          <div className="mb-6">
            <h3 className="text-gray-800 mb-3">Método de Pago</h3>
            <div className="grid grid-cols-2 gap-3">
              {paymentMethods.map((method) => {
                const Icon = method.icon;
                return (
                  <button
                    key={method.id}
                    onClick={() => setSelectedMethod(method.id)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      selectedMethod === method.id
                        ? `border-${method.color}-500 bg-${method.color}-50`
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <Icon className={`w-8 h-8 mx-auto mb-2 ${
                      selectedMethod === method.id 
                        ? `text-${method.color}-500`
                        : 'text-gray-400'
                    }`} />
                    <span className={`text-sm ${
                      selectedMethod === method.id 
                        ? `text-${method.color}-700`
                        : 'text-gray-600'
                    }`}>
                      {method.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cash Input */}
          {selectedMethod === 'efectivo' && (
            <div className="mb-6">
              <h3 className="text-gray-800 mb-3">Monto Recibido</h3>
              <div className="relative mb-4">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                  $
                </span>
                <input
                  type="number"
                  value={receivedAmount}
                  onChange={(e) => setReceivedAmount(e.target.value)}
                  placeholder="0"
                  step="1000"
                  min="0"
                  className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-lg"
                  autoFocus
                />
              </div>

              {/* Quick Amount Buttons */}
              <div className="grid grid-cols-4 gap-2 mb-4">
                {[
                  Math.ceil(order.total / 1000) * 1000,
                  Math.ceil(order.total / 5000) * 5000,
                  Math.ceil(order.total / 10000) * 10000,
                  Math.ceil(order.total / 20000) * 20000
                ].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => setReceivedAmount(amount.toString())}
                    className="bg-gray-100 hover:bg-gray-200 py-2 px-3 rounded-lg text-sm transition-colors"
                  >
                    ${(amount / 1000).toFixed(0)}k
                  </button>
                ))}
              </div>

              {/* Change Display */}
              {received >= order.total && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-green-700">Cambio a Devolver</span>
                    <span className="text-green-600 text-2xl">
                      ${change.toLocaleString('es-CO')}
                    </span>
                  </div>
                </div>
              )}

              {received > 0 && received < order.total && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="text-red-700 text-sm">
                    Falta: ${(order.total - received).toLocaleString('es-CO')}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Digital Payment Info */}
          {selectedMethod !== 'efectivo' && (
            <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-blue-800 text-sm">
                {selectedMethod === 'tarjeta' && 'Procesa el pago con el datáfono y confirma la transacción'}
                {selectedMethod === 'transferencia' && 'Confirma que la transferencia haya sido recibida antes de aprobar'}
                {selectedMethod === 'qr' && 'Verifica que el pago QR haya sido confirmado en la app'}
              </p>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-lg transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={handleProcessPayment}
              disabled={isProcessing || (selectedMethod === 'efectivo' && received < order.total)}
              className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg transition-colors flex items-center justify-center gap-2 disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              <DollarSign className="w-5 h-5" />
              <span>{isProcessing ? 'Procesando...' : 'Confirmar Pago'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
