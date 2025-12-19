import { Clock, Users, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { Order } from '../../types/orders';

interface ActiveOrdersProps {
  orders: Order[];
  onCancelOrder: (orderId: string) => void;
  onCompleteOrder: (orderId: string) => void;
}

export function ActiveOrders({ orders, onCancelOrder, onCompleteOrder }: ActiveOrdersProps) {
  const activeOrders = orders.filter(o => 
    o.status !== 'entregado' && o.status !== 'cancelado'
  );

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pendiente':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'en-preparacion':
        return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'listo':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'entregado':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'pendiente':
        return 'Pendiente';
      case 'en-preparacion':
        return 'En Preparación';
      case 'listo':
        return 'Listo para Entregar';
      case 'entregado':
        return 'Entregado';
      case 'cancelado':
        return 'Cancelado';
      default:
        return 'Desconocido';
    }
  };

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'pendiente':
        return <Clock className="w-5 h-5" />;
      case 'en-preparacion':
        return <AlertCircle className="w-5 h-5" />;
      case 'listo':
        return <CheckCircle className="w-5 h-5" />;
      default:
        return <Clock className="w-5 h-5" />;
    }
  };

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('es-CO', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (activeOrders.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md p-12 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 rounded-full mb-4">
          <Users className="w-10 h-10 text-blue-500" />
        </div>
        <h3 className="text-gray-800 mb-2">No hay pedidos activos</h3>
        <p className="text-gray-600">
          Los pedidos que crees aparecerán aquí
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-gray-800">Pedidos Activos</h2>
        <span className="text-gray-600">
          {activeOrders.length} {activeOrders.length === 1 ? 'pedido' : 'pedidos'}
        </span>
      </div>

      <div className="space-y-4">
        {activeOrders.map((order) => (
          <div
            key={order.id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5" />
                  <span>Mesa {order.tableNumber}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4" />
                  <span>{formatTime(order.createdAt)}</span>
                </div>
              </div>
              <div className="text-sm text-blue-100">
                Pedido #{order.id.slice(0, 8).toUpperCase()}
              </div>
            </div>

            {/* Content */}
            <div className="p-4">
              {/* Status */}
              <div className="flex items-center justify-between mb-4">
                <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${getStatusColor(order.status)}`}>
                  {getStatusIcon(order.status)}
                  <span>{getStatusText(order.status)}</span>
                </div>
                <div className="text-right">
                  <p className="text-gray-600 text-sm">Total</p>
                  <p className="text-[#c9b079] text-xl">
                    ${order.total.toLocaleString('es-CO')}
                  </p>
                </div>
              </div>

              {/* Items */}
              <div className="mb-4">
                <h4 className="text-gray-700 text-sm mb-2">Platillos:</h4>
                <div className="space-y-2">
                  {order.items.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between bg-gray-50 p-3 rounded-lg"
                    >
                      <div className="flex-1">
                        <p className="text-gray-800">{item.dishName}</p>
                        {item.notes && (
                          <p className="text-gray-500 text-sm mt-1">
                            Nota: {item.notes}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-gray-600">x{item.quantity}</span>
                        <span className="text-gray-800 min-w-[80px] text-right">
                          ${(item.price * item.quantity).toLocaleString('es-CO')}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Notes */}
              {order.notes && (
                <div className="mb-4 bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                  <p className="text-yellow-800 text-sm">
                    <span className="font-semibold">Nota del pedido:</span> {order.notes}
                  </p>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2">
                {order.status === 'listo' && (
                  <button
                    onClick={() => onCompleteOrder(order.id)}
                    className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <CheckCircle className="w-4 h-4" />
                    <span>Marcar como Entregado</span>
                  </button>
                )}
                {order.status === 'pendiente' && (
                  <button
                    onClick={() => onCancelOrder(order.id)}
                    className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <XCircle className="w-4 h-4" />
                    <span>Cancelar Pedido</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
