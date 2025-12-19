import { Clock, Users, ArrowRight, CheckCircle } from 'lucide-react';
import { Order } from '../../types/orders';

interface OrderCardProps {
  order: Order;
  elapsedTime: string;
  priorityLevel: 'normal' | 'medium' | 'high';
  actionLabel: string | null;
  actionColor: 'orange' | 'green';
  onAction: (orderId: string) => void;
}

export function OrderCard({ 
  order, 
  elapsedTime, 
  priorityLevel,
  actionLabel,
  actionColor,
  onAction 
}: OrderCardProps) {
  const getPriorityColor = () => {
    switch (priorityLevel) {
      case 'normal':
        return 'from-blue-500 to-blue-600';
      case 'medium':
        return 'from-yellow-500 to-yellow-600';
      case 'high':
        return 'from-red-500 to-red-600';
      default:
        return 'from-blue-500 to-blue-600';
    }
  };

  const getPriorityBadge = () => {
    switch (priorityLevel) {
      case 'medium':
        return (
          <span className="bg-yellow-100 text-yellow-700 text-xs px-2 py-1 rounded-full">
            Atención
          </span>
        );
      case 'high':
        return (
          <span className="bg-red-100 text-red-700 text-xs px-2 py-1 rounded-full animate-pulse">
            Urgente
          </span>
        );
      default:
        return null;
    }
  };

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('es-CO', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Agrupar items por platillo para mejor visualización
  const groupedItems = order.items.reduce((acc, item) => {
    const existing = acc.find(i => i.dishId === item.dishId && i.notes === item.notes);
    if (existing) {
      existing.quantity += item.quantity;
    } else {
      acc.push({ ...item });
    }
    return acc;
  }, [] as typeof order.items);

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all">
      {/* Header */}
      <div className={`bg-gradient-to-r ${getPriorityColor()} text-white p-4`}>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5" />
            <span className="text-lg">Mesa {order.tableNumber}</span>
          </div>
          {getPriorityBadge()}
        </div>
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>{elapsedTime}</span>
          </div>
          <span className="text-white/90">{formatTime(order.createdAt)}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Order Info */}
        <div className="mb-4 pb-3 border-b border-gray-200">
          <div className="flex items-center justify-between mb-1">
            <span className="text-gray-500 text-xs">Pedido</span>
            <span className="text-gray-800 text-xs font-mono">
              #{order.id.slice(0, 8).toUpperCase()}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-500 text-xs">Mesero</span>
            <span className="text-gray-800 text-xs">{order.waiterName}</span>
          </div>
        </div>

        {/* Items */}
        <div className="space-y-3 mb-4">
          <h4 className="text-gray-700 text-sm mb-2">Platillos:</h4>
          {groupedItems.map((item, index) => (
            <div
              key={`${item.dishId}-${index}`}
              className="bg-gray-50 rounded-lg p-3"
            >
              <div className="flex items-start justify-between mb-1">
                <span className="text-gray-800 flex-1">{item.dishName}</span>
                <span className="bg-[#c9b079] text-white text-sm px-3 py-1 rounded-full ml-2">
                  x{item.quantity}
                </span>
              </div>
              {item.notes && (
                <div className="mt-2 bg-yellow-50 border border-yellow-200 rounded p-2">
                  <p className="text-yellow-800 text-xs">
                    <span className="font-semibold">Nota:</span> {item.notes}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Order Notes */}
        {order.notes && (
          <div className="mb-4 bg-orange-50 border border-orange-200 rounded-lg p-3">
            <p className="text-orange-800 text-sm">
              <span className="font-semibold">Nota general:</span> {order.notes}
            </p>
          </div>
        )}

        {/* Total Items Count */}
        <div className="bg-gray-100 rounded-lg p-3 mb-4">
          <div className="flex items-center justify-between">
            <span className="text-gray-600 text-sm">Total de platillos</span>
            <span className="text-gray-800">{order.items.reduce((sum, item) => sum + item.quantity, 0)}</span>
          </div>
        </div>

        {/* Action Button */}
        {actionLabel && (
          <button
            onClick={() => onAction(order.id)}
            className={`w-full ${
              actionColor === 'orange'
                ? 'bg-orange-500 hover:bg-orange-600'
                : 'bg-green-500 hover:bg-green-600'
            } text-white py-3 rounded-lg transition-colors flex items-center justify-center gap-2`}
          >
            {actionColor === 'orange' ? (
              <ArrowRight className="w-5 h-5" />
            ) : (
              <CheckCircle className="w-5 h-5" />
            )}
            <span>{actionLabel}</span>
          </button>
        )}
      </div>
    </div>
  );
}
