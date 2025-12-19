import { useState } from 'react';
import { Utensils, LogOut, Users, ClipboardList, Plus } from 'lucide-react';
import { User } from '../../types/auth';
import { TablesView } from './TablesView';
import { ActiveOrders } from './ActiveOrders';
import { CreateOrder } from './CreateOrder';
import { useOrders } from '../../contexts/OrderContext';

interface WaiterDashboardProps {
  user: User;
  onLogout: () => void;
}

type WaiterView = 'tables' | 'orders' | 'create-order';

export function WaiterDashboard({ user, onLogout }: WaiterDashboardProps) {
  const [currentView, setCurrentView] = useState<WaiterView>('tables');
  const [selectedTable, setSelectedTable] = useState<number | null>(null);
  
  const { orders, tables, addOrder, cancelOrder, completeOrder } = useOrders();

  const handleCreateOrder = (newOrder: any) => {
    addOrder(newOrder);
    setCurrentView('tables');
    setSelectedTable(null);
  };

  const handleCancelOrder = (orderId: string) => {
    cancelOrder(orderId);
  };

  const handleCompleteOrder = (orderId: string) => {
    completeOrder(orderId);
  };

  const handleStartCreateOrder = (tableNumber: number) => {
    setSelectedTable(tableNumber);
    setCurrentView('create-order');
  };

  const activeOrdersCount = orders.filter(o => 
    o.status !== 'entregado' && o.status !== 'cancelado' && o.waiter === user.id
  ).length;

  const occupiedTablesCount = tables.filter(t => t.status === 'ocupada').length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      {/* Header */}
      <header className="bg-[#1d2c3c] shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-blue-500 p-2 rounded-lg">
                <Utensils className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-white text-lg">Panel de Mesero</h1>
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

      {/* Stats Bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="bg-blue-500 p-2 rounded-lg">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-blue-600 text-sm">Mesas Ocupadas</p>
                  <p className="text-2xl text-blue-700">{occupiedTablesCount}</p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="bg-orange-500 p-2 rounded-lg">
                  <ClipboardList className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-orange-600 text-sm">Pedidos Activos</p>
                  <p className="text-2xl text-orange-700">{activeOrdersCount}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-2 overflow-x-auto">
            <button
              onClick={() => setCurrentView('tables')}
              className={`px-6 py-3 border-b-2 transition-colors whitespace-nowrap ${
                currentView === 'tables'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-blue-600'
              }`}
            >
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                <span>Gestión de Mesas</span>
              </div>
            </button>
            <button
              onClick={() => setCurrentView('orders')}
              className={`px-6 py-3 border-b-2 transition-colors whitespace-nowrap ${
                currentView === 'orders'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-blue-600'
              }`}
            >
              <div className="flex items-center gap-2">
                <ClipboardList className="w-4 h-4" />
                <span>Pedidos Activos</span>
                {activeOrdersCount > 0 && (
                  <span className="bg-blue-500 text-white text-xs px-2 py-0.5 rounded-full">
                    {activeOrdersCount}
                  </span>
                )}
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {currentView === 'tables' && (
          <TablesView 
            tables={tables} 
            orders={orders}
            onCreateOrder={handleStartCreateOrder}
          />
        )}
        {currentView === 'orders' && (
          <ActiveOrders 
            orders={orders.filter(o => o.waiter === user.id)}
            onCancelOrder={handleCancelOrder}
            onCompleteOrder={handleCompleteOrder}
          />
        )}
        {currentView === 'create-order' && selectedTable !== null && (
          <CreateOrder
            tableNumber={selectedTable}
            waiter={user}
            onCreateOrder={handleCreateOrder}
            onCancel={() => {
              setCurrentView('tables');
              setSelectedTable(null);
            }}
          />
        )}
      </main>
    </div>
  );
}