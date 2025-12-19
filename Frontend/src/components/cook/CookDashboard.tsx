import { useState, useEffect } from 'react';
import { ChefHat, LogOut, Clock, Flame, CheckCircle, AlertCircle } from 'lucide-react';
import { User } from '../../types/auth';
import { Order } from '../../types/orders';
import { OrderQueue } from './OrderQueue';

interface CookDashboardProps {
  user: User;
  onLogout: () => void;
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, newStatus: Order['status']) => void;
}

type CookView = 'pending' | 'in-progress' | 'ready';

export function CookDashboard({ user, onLogout, orders, onUpdateOrderStatus }: CookDashboardProps) {
  const [currentView, setCurrentView] = useState<CookView>('pending');
  const [audioEnabled, setAudioEnabled] = useState(true);

  // Filtrar órdenes según la vista
  const pendingOrders = orders.filter(o => o.status === 'pendiente');
  const inProgressOrders = orders.filter(o => o.status === 'en-preparacion');
  const readyOrders = orders.filter(o => o.status === 'listo');

  // Notificación de nuevas órdenes
  useEffect(() => {
    if (audioEnabled && pendingOrders.length > 0) {
      // En un entorno real, aquí se reproduciría un sonido de notificación
      console.log('Nueva orden pendiente!');
    }
  }, [pendingOrders.length, audioEnabled]);

  const handleStartPreparation = (orderId: string) => {
    onUpdateOrderStatus(orderId, 'en-preparacion');
  };

  const handleMarkAsReady = (orderId: string) => {
    onUpdateOrderStatus(orderId, 'listo');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-orange-100">
      {/* Header */}
      <header className="bg-[#1d2c3c] shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-orange-500 p-2 rounded-lg">
                <ChefHat className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-white text-lg">Panel de Cocina</h1>
                <p className="text-[#c9b079] text-sm">{user.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setAudioEnabled(!audioEnabled)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  audioEnabled
                    ? 'bg-green-500 hover:bg-green-600 text-white'
                    : 'bg-gray-500 hover:bg-gray-600 text-white'
                }`}
                title={audioEnabled ? 'Notificaciones: Activadas' : 'Notificaciones: Desactivadas'}
              >
                <AlertCircle className="w-4 h-4" />
              </button>
              <button
                onClick={onLogout}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Cerrar Sesión</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Stats Bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="bg-yellow-500 p-2 rounded-lg">
                  <Clock className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-yellow-600 text-sm">Pendientes</p>
                  <p className="text-2xl text-yellow-700">{pendingOrders.length}</p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="bg-orange-500 p-2 rounded-lg">
                  <Flame className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-orange-600 text-sm">En Preparación</p>
                  <p className="text-2xl text-orange-700">{inProgressOrders.length}</p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="bg-green-500 p-2 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-green-600 text-sm">Listos</p>
                  <p className="text-2xl text-green-700">{readyOrders.length}</p>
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
              onClick={() => setCurrentView('pending')}
              className={`px-6 py-3 border-b-2 transition-colors whitespace-nowrap ${
                currentView === 'pending'
                  ? 'border-yellow-500 text-yellow-600'
                  : 'border-transparent text-gray-600 hover:text-yellow-600'
              }`}
            >
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>Pendientes</span>
                {pendingOrders.length > 0 && (
                  <span className="bg-yellow-500 text-white text-xs px-2 py-0.5 rounded-full">
                    {pendingOrders.length}
                  </span>
                )}
              </div>
            </button>
            <button
              onClick={() => setCurrentView('in-progress')}
              className={`px-6 py-3 border-b-2 transition-colors whitespace-nowrap ${
                currentView === 'in-progress'
                  ? 'border-orange-500 text-orange-600'
                  : 'border-transparent text-gray-600 hover:text-orange-600'
              }`}
            >
              <div className="flex items-center gap-2">
                <Flame className="w-4 h-4" />
                <span>En Preparación</span>
                {inProgressOrders.length > 0 && (
                  <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full">
                    {inProgressOrders.length}
                  </span>
                )}
              </div>
            </button>
            <button
              onClick={() => setCurrentView('ready')}
              className={`px-6 py-3 border-b-2 transition-colors whitespace-nowrap ${
                currentView === 'ready'
                  ? 'border-green-500 text-green-600'
                  : 'border-transparent text-gray-600 hover:text-green-600'
              }`}
            >
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                <span>Listos</span>
                {readyOrders.length > 0 && (
                  <span className="bg-green-500 text-white text-xs px-2 py-0.5 rounded-full">
                    {readyOrders.length}
                  </span>
                )}
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {currentView === 'pending' && (
          <OrderQueue
            orders={pendingOrders}
            title="Órdenes Pendientes"
            emptyMessage="No hay órdenes pendientes"
            actionLabel="Iniciar Preparación"
            actionColor="orange"
            onAction={handleStartPreparation}
          />
        )}
        {currentView === 'in-progress' && (
          <OrderQueue
            orders={inProgressOrders}
            title="Órdenes en Preparación"
            emptyMessage="No hay órdenes en preparación"
            actionLabel="Marcar como Listo"
            actionColor="green"
            onAction={handleMarkAsReady}
          />
        )}
        {currentView === 'ready' && (
          <OrderQueue
            orders={readyOrders}
            title="Órdenes Listas"
            emptyMessage="No hay órdenes listas"
            actionLabel={null}
            actionColor="green"
            onAction={() => {}}
          />
        )}
      </main>
    </div>
  );
}
