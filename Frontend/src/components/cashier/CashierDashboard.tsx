import { useState } from 'react';
import { DollarSign, LogOut, CreditCard, Receipt, TrendingUp, AlertCircle } from 'lucide-react';
import { User } from '../../types/auth';
import { useOrders } from '../../contexts/OrderContext';
import { usePayments } from '../../contexts/PaymentContext';
import { PendingPayments } from './PendingPayments';
import { PaymentHistory } from './PaymentHistory';
import { CashRegisterView } from './CashRegisterView';
import { OpenCashRegister } from './OpenCashRegister';

interface CashierDashboardProps {
  user: User;
  onLogout: () => void;
}

type CashierView = 'pending' | 'history' | 'register';

export function CashierDashboard({ user, onLogout }: CashierDashboardProps) {
  const [currentView, setCurrentView] = useState<CashierView>('pending');
  const { orders } = useOrders();
  const { payments, cashRegister } = usePayments();

  // Filtrar órdenes entregadas y pendientes de pago
  const pendingPaymentOrders = orders.filter(o => 
    o.status === 'entregado' && o.paymentStatus === 'pendiente'
  );

  // Pagos de hoy
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayPayments = payments.filter(p => 
    new Date(p.createdAt).getTime() >= today.getTime()
  );

  const todayTotal = todayPayments.reduce((sum, p) => sum + p.amount, 0);
  const todayCount = todayPayments.length;

  // Si no hay caja abierta, mostrar formulario
  if (!cashRegister || cashRegister.closedAt) {
    return <OpenCashRegister user={user} onLogout={onLogout} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100">
      {/* Header */}
      <header className="bg-[#1d2c3c] shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-green-500 p-2 rounded-lg">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-white text-lg">Panel de Caja</h1>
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

      {/* Cash Register Alert */}
      <div className="bg-green-600 text-white">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <AlertCircle className="w-4 h-4" />
              <span>Caja Abierta desde {new Date(cashRegister.openedAt).toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
            <div className="text-sm">
              Monto Inicial: ${cashRegister.openingAmount.toLocaleString('es-CO')}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="bg-red-500 p-2 rounded-lg">
                  <Receipt className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-red-600 text-sm">Pendientes</p>
                  <p className="text-2xl text-red-700">{pendingPaymentOrders.length}</p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="bg-blue-500 p-2 rounded-lg">
                  <CreditCard className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-blue-600 text-sm">Transacciones Hoy</p>
                  <p className="text-2xl text-blue-700">{todayCount}</p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="bg-green-500 p-2 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-green-600 text-sm">Total Hoy</p>
                  <p className="text-xl text-green-700">${todayTotal.toLocaleString('es-CO')}</p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="bg-purple-500 p-2 rounded-lg">
                  <DollarSign className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-purple-600 text-sm">En Caja</p>
                  <p className="text-xl text-purple-700">${cashRegister.totalSales.toLocaleString('es-CO')}</p>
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
                  ? 'border-green-500 text-green-600'
                  : 'border-transparent text-gray-600 hover:text-green-600'
              }`}
            >
              <div className="flex items-center gap-2">
                <Receipt className="w-4 h-4" />
                <span>Pagos Pendientes</span>
                {pendingPaymentOrders.length > 0 && (
                  <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                    {pendingPaymentOrders.length}
                  </span>
                )}
              </div>
            </button>
            <button
              onClick={() => setCurrentView('history')}
              className={`px-6 py-3 border-b-2 transition-colors whitespace-nowrap ${
                currentView === 'history'
                  ? 'border-green-500 text-green-600'
                  : 'border-transparent text-gray-600 hover:text-green-600'
              }`}
            >
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4" />
                <span>Historial</span>
              </div>
            </button>
            <button
              onClick={() => setCurrentView('register')}
              className={`px-6 py-3 border-b-2 transition-colors whitespace-nowrap ${
                currentView === 'register'
                  ? 'border-green-500 text-green-600'
                  : 'border-transparent text-gray-600 hover:text-green-600'
              }`}
            >
              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4" />
                <span>Cierre de Caja</span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {currentView === 'pending' && (
          <PendingPayments 
            orders={pendingPaymentOrders}
            cashier={user}
          />
        )}
        {currentView === 'history' && (
          <PaymentHistory payments={todayPayments} />
        )}
        {currentView === 'register' && (
          <CashRegisterView cashRegister={cashRegister} />
        )}
      </main>
    </div>
  );
}
