import { useState } from 'react';
import { Users, DollarSign } from 'lucide-react';
import { Order } from '../../types/orders';
import { User } from '../../types/auth';
import { PaymentModal } from './PaymentModal';

interface PendingPaymentsProps {
  orders: Order[];
  cashier: User;
}

export function PendingPayments({ orders, cashier }: PendingPaymentsProps) {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const handlePayment = (order: Order) => {
    setSelectedOrder(order);
  };

  const handleCloseModal = () => {
    setSelectedOrder(null);
  };

  if (orders.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md p-12 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
          <DollarSign className="w-10 h-10 text-green-500" />
        </div>
        <h3 className="text-gray-800 mb-2">No hay pagos pendientes</h3>
        <p className="text-gray-600">
          Las órdenes listas para cobrar aparecerán aquí
        </p>
      </div>
    );
  }

  return (
    <>
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-gray-800">Pagos Pendientes</h2>
          <span className="text-gray-600">
            {orders.length} {orders.length === 1 ? 'cuenta' : 'cuentas'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    <span className="text-lg">Mesa {order.tableNumber}</span>
                  </div>
                </div>
                <div className="text-sm text-green-100">
                  Pedido #{order.id.slice(0, 8).toUpperCase()}
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                {/* Order Info */}
                <div className="mb-4 pb-3 border-b border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-500 text-xs">Mesero</span>
                    <span className="text-gray-800 text-xs">{order.waiterName}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 text-xs">Items</span>
                    <span className="text-gray-800 text-xs">
                      {order.items.reduce((sum, item) => sum + item.quantity, 0)} platillos
                    </span>
                  </div>
                </div>

                {/* Items Summary */}
                <div className="mb-4 space-y-2">
                  {order.items.slice(0, 3).map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="text-gray-600 truncate flex-1">
                        {item.quantity}x {item.dishName}
                      </span>
                      <span className="text-gray-800 ml-2">
                        ${(item.price * item.quantity).toLocaleString('es-CO')}
                      </span>
                    </div>
                  ))}
                  {order.items.length > 3 && (
                    <p className="text-gray-500 text-xs">
                      +{order.items.length - 3} platillos más
                    </p>
                  )}
                </div>

                {/* Total */}
                <div className="bg-gray-100 rounded-lg p-3 mb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Total a Pagar</span>
                    <span className="text-[#c9b079] text-2xl">
                      ${order.total.toLocaleString('es-CO')}
                    </span>
                  </div>
                </div>

                {/* Action */}
                <button
                  onClick={() => handlePayment(order)}
                  className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <DollarSign className="w-5 h-5" />
                  <span>Procesar Pago</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Modal */}
      {selectedOrder && (
        <PaymentModal
          order={selectedOrder}
          cashier={cashier}
          onClose={handleCloseModal}
        />
      )}
    </>
  );
}
