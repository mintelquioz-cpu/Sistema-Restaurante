import { Clock, Users, ChefHat, AlertCircle } from 'lucide-react';
import { Order } from '../../types/orders';
import { OrderCard } from './OrderCard';

interface OrderQueueProps {
  orders: Order[];
  title: string;
  emptyMessage: string;
  actionLabel: string | null;
  actionColor: 'orange' | 'green';
  onAction: (orderId: string) => void;
}

export function OrderQueue({ 
  orders, 
  title, 
  emptyMessage, 
  actionLabel, 
  actionColor,
  onAction 
}: OrderQueueProps) {
  // Ordenar por tiempo de creación (más antiguas primero)
  const sortedOrders = [...orders].sort((a, b) => 
    new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );

  // Calcular tiempo transcurrido
  const getElapsedTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - new Date(date).getTime();
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Ahora mismo';
    if (minutes === 1) return 'Hace 1 minuto';
    if (minutes < 60) return `Hace ${minutes} minutos`;
    
    const hours = Math.floor(minutes / 60);
    if (hours === 1) return 'Hace 1 hora';
    return `Hace ${hours} horas`;
  };

  // Determinar prioridad por tiempo
  const getPriorityLevel = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - new Date(date).getTime();
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 10) return 'normal';
    if (minutes < 20) return 'medium';
    return 'high';
  };

  if (orders.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md p-12 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-4">
          <ChefHat className="w-10 h-10 text-gray-400" />
        </div>
        <h3 className="text-gray-800 mb-2">{emptyMessage}</h3>
        <p className="text-gray-600">
          Las órdenes que recibas aparecerán aquí
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-gray-800">{title}</h2>
        <span className="text-gray-600">
          {orders.length} {orders.length === 1 ? 'orden' : 'órdenes'}
        </span>
      </div>

      {/* Priority Legend */}
      {orders.some(o => getPriorityLevel(o.createdAt) !== 'normal') && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-yellow-800 text-sm mb-2">
                <span className="font-semibold">Sistema de Prioridad:</span> Las órdenes cambian de color según el tiempo de espera
              </p>
              <div className="flex gap-4 text-xs">
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-blue-500 rounded"></div>
                  <span className="text-gray-700">&lt; 10 min</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-yellow-500 rounded"></div>
                  <span className="text-gray-700">10-20 min</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-red-500 rounded"></div>
                  <span className="text-gray-700">&gt; 20 min</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Orders Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
        {sortedOrders.map((order) => (
          <OrderCard
            key={order.id}
            order={order}
            elapsedTime={getElapsedTime(order.createdAt)}
            priorityLevel={getPriorityLevel(order.createdAt)}
            actionLabel={actionLabel}
            actionColor={actionColor}
            onAction={onAction}
          />
        ))}
      </div>
    </div>
  );
}