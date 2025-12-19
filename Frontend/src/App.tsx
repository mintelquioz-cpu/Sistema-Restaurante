import { useState } from 'react';
import { PublicMenu } from './components/PublicMenu';
import { LoginForm } from './components/LoginForm';
import { DashboardPlaceholder } from './components/DashboardPlaceholder';
import { WaiterDashboard } from './components/waiter/WaiterDashboard';
import { CookDashboard } from './components/cook/CookDashboard';
import { CashierDashboard } from './components/cashier/CashierDashboard';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { OrderProvider, useOrders } from './contexts/OrderContext';
import { PaymentProvider } from './contexts/PaymentContext';
import { UserProvider } from './contexts/UserContext';
import { MenuProvider } from './contexts/MenuContext';
import { AuthState, User } from './types/auth';

type AppView = 'public-menu' | 'login' | 'dashboard';

function AppContent() {
  const [currentView, setCurrentView] = useState<AppView>('public-menu');
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    user: null
  });

  const { orders, updateOrderStatus } = useOrders();

  const handleLogin = (user: User) => {
    setAuthState({
      isAuthenticated: true,
      user
    });
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setAuthState({
      isAuthenticated: false,
      user: null
    });
    setCurrentView('public-menu');
  };

  const handleGoToLogin = () => {
    setCurrentView('login');
  };

  const handleBackToMenu = () => {
    setCurrentView('public-menu');
  };

  // Renderizar la vista correspondiente
  if (currentView === 'login') {
    return <LoginForm onLogin={handleLogin} onBackToMenu={handleBackToMenu} />;
  }

  if (currentView === 'dashboard' && authState.isAuthenticated && authState.user) {
    // Renderizar panel específico según el rol
    if (authState.user.role === 'mesero') {
      return <WaiterDashboard user={authState.user} onLogout={handleLogout} />;
    }
    
    if (authState.user.role === 'cocinero') {
      return (
        <CookDashboard 
          user={authState.user} 
          onLogout={handleLogout}
          orders={orders}
          onUpdateOrderStatus={updateOrderStatus}
        />
      );
    }
    
    if (authState.user.role === 'cajero') {
      return <CashierDashboard user={authState.user} onLogout={handleLogout} />;
    }
    
    if (authState.user.role === 'administrador') {
      return <AdminDashboard user={authState.user} onLogout={handleLogout} />;
    }
    
    // Para otros roles, mostrar placeholder
    return <DashboardPlaceholder user={authState.user} onLogout={handleLogout} />;
  }

  return <PublicMenu onGoToLogin={handleGoToLogin} />;
}

export default function App() {
  return (
    <MenuProvider>
      <UserProvider>
        <OrderProvider>
          <PaymentProvider>
            <AppContent />
          </PaymentProvider>
        </OrderProvider>
      </UserProvider>
    </MenuProvider>
  );
}