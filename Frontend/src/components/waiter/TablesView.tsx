import { Users, Plus, Circle } from 'lucide-react';
import { Table, Order } from '../../types/orders';

interface TablesViewProps {
  tables: Table[];
  orders: Order[];
  onCreateOrder: (tableNumber: number) => void;
}

export function TablesView({ tables, orders, onCreateOrder }: TablesViewProps) {
  const getTableOrder = (table: Table): Order | undefined => {
    return orders.find(o => o.id === table.currentOrderId);
  };

  const getStatusColor = (status: Table['status']) => {
    switch (status) {
      case 'disponible':
        return 'from-green-400 to-green-500';
      case 'ocupada':
        return 'from-red-400 to-red-500';
      case 'reservada':
        return 'from-yellow-400 to-yellow-500';
      default:
        return 'from-gray-400 to-gray-500';
    }
  };

  const getStatusText = (status: Table['status']) => {
    switch (status) {
      case 'disponible':
        return 'Disponible';
      case 'ocupada':
        return 'Ocupada';
      case 'reservada':
        return 'Reservada';
      default:
        return 'Desconocido';
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-gray-800">Gestión de Mesas</h2>
        <div className="flex gap-4 text-sm">
          <div className="flex items-center gap-2">
            <Circle className="w-3 h-3 fill-green-500 text-green-500" />
            <span className="text-gray-600">Disponible</span>
          </div>
          <div className="flex items-center gap-2">
            <Circle className="w-3 h-3 fill-red-500 text-red-500" />
            <span className="text-gray-600">Ocupada</span>
          </div>
          <div className="flex items-center gap-2">
            <Circle className="w-3 h-3 fill-yellow-500 text-yellow-500" />
            <span className="text-gray-600">Reservada</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {tables.map((table) => {
          const order = getTableOrder(table);
          return (
            <div
              key={table.number}
              className={`bg-white rounded-xl shadow-md overflow-hidden transition-all hover:shadow-lg ${
                table.status === 'disponible' ? 'cursor-pointer hover:scale-105' : ''
              }`}
              onClick={() => table.status === 'disponible' && onCreateOrder(table.number)}
            >
              <div className={`bg-gradient-to-br ${getStatusColor(table.status)} p-4 text-white`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl">Mesa {table.number}</span>
                  <Users className="w-5 h-5" />
                </div>
                <div className="text-white/90 text-sm">
                  Capacidad: {table.capacity} personas
                </div>
              </div>
              
              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-gray-600">Estado:</span>
                  <span className={`text-sm px-2 py-1 rounded-full ${
                    table.status === 'disponible' 
                      ? 'bg-green-100 text-green-700'
                      : table.status === 'ocupada'
                      ? 'bg-red-100 text-red-700'
                      : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {getStatusText(table.status)}
                  </span>
                </div>

                {table.status === 'disponible' && (
                  <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition-colors flex items-center justify-center gap-2">
                    <Plus className="w-4 h-4" />
                    <span>Crear Pedido</span>
                  </button>
                )}

                {table.status === 'ocupada' && order && (
                  <div className="space-y-2">
                    <div className="text-xs text-gray-500">
                      <p>Pedido: #{order.id.slice(0, 8)}</p>
                      <p>Items: {order.items.length}</p>
                      <p className="text-[#c9b079]">Total: ${order.total.toLocaleString('es-CO')}</p>
                    </div>
                    <div className={`text-xs px-2 py-1 rounded-full text-center ${
                      order.status === 'pendiente'
                        ? 'bg-yellow-100 text-yellow-700'
                        : order.status === 'en-preparacion'
                        ? 'bg-orange-100 text-orange-700'
                        : order.status === 'listo'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}>
                      {order.status === 'pendiente' && 'Pendiente'}
                      {order.status === 'en-preparacion' && 'En Preparación'}
                      {order.status === 'listo' && 'Listo'}
                      {order.status === 'entregado' && 'Entregado'}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
