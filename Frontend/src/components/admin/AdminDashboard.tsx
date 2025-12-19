import { useState } from 'react';
import { Settings, LogOut, Users, UtensilsCrossed, BarChart3, Sliders } from 'lucide-react';
import { User } from '../../types/auth';
import { UserManagement } from './UserManagement';
import { MenuManagement } from './MenuManagement';
import { Reports } from './Reports';
import { Configuration } from './Configuration';

interface AdminDashboardProps {
  user: User;
  onLogout: () => void;
}

type AdminView = 'users' | 'menu' | 'reports' | 'config';

export function AdminDashboard({ user, onLogout }: AdminDashboardProps) {
  const [currentView, setCurrentView] = useState<AdminView>('users');

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-purple-100">
      {/* Header */}
      <header className="bg-[#1d2c3c] shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-purple-500 p-2 rounded-lg">
                <Settings className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-white text-lg">Panel de Administrador</h1>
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

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-2 overflow-x-auto">
            <button
              onClick={() => setCurrentView('users')}
              className={`px-6 py-3 border-b-2 transition-colors whitespace-nowrap ${
                currentView === 'users'
                  ? 'border-purple-500 text-purple-600'
                  : 'border-transparent text-gray-600 hover:text-purple-600'
              }`}
            >
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                <span>Usuarios</span>
              </div>
            </button>
            <button
              onClick={() => setCurrentView('menu')}
              className={`px-6 py-3 border-b-2 transition-colors whitespace-nowrap ${
                currentView === 'menu'
                  ? 'border-purple-500 text-purple-600'
                  : 'border-transparent text-gray-600 hover:text-purple-600'
              }`}
            >
              <div className="flex items-center gap-2">
                <UtensilsCrossed className="w-4 h-4" />
                <span>Menú</span>
              </div>
            </button>
            <button
              onClick={() => setCurrentView('reports')}
              className={`px-6 py-3 border-b-2 transition-colors whitespace-nowrap ${
                currentView === 'reports'
                  ? 'border-purple-500 text-purple-600'
                  : 'border-transparent text-gray-600 hover:text-purple-600'
              }`}
            >
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                <span>Reportes</span>
              </div>
            </button>
            <button
              onClick={() => setCurrentView('config')}
              className={`px-6 py-3 border-b-2 transition-colors whitespace-nowrap ${
                currentView === 'config'
                  ? 'border-purple-500 text-purple-600'
                  : 'border-transparent text-gray-600 hover:text-purple-600'
              }`}
            >
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4" />
                <span>Configuración</span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {currentView === 'users' && <UserManagement />}
        {currentView === 'menu' && <MenuManagement />}
        {currentView === 'reports' && <Reports />}
        {currentView === 'config' && <Configuration />}
      </main>
    </div>
  );
}
