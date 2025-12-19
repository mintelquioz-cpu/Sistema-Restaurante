import { User, LogOut, ChefHat, Utensils, DollarSign, Settings } from 'lucide-react';
import { User as UserType, UserRole } from '../types/auth';

interface DashboardPlaceholderProps {
  user: UserType;
  onLogout: () => void;
}

const roleConfig: Record<UserRole, { icon: React.ReactNode; color: string; title: string; description: string }> = {
  mesero: {
    icon: <Utensils className="w-16 h-16" />,
    color: 'from-blue-500 to-blue-600',
    title: 'Panel de Mesero',
    description: 'Gestiona pedidos, mesas y atiende a los clientes'
  },
  cocinero: {
    icon: <ChefHat className="w-16 h-16" />,
    color: 'from-orange-500 to-orange-600',
    title: 'Panel de Cocina',
    description: 'Administra órdenes entrantes y actualiza estados de preparación'
  },
  cajero: {
    icon: <DollarSign className="w-16 h-16" />,
    color: 'from-green-500 to-green-600',
    title: 'Panel de Caja',
    description: 'Procesa pagos, gestiona el historial y cierre de caja'
  },
  administrador: {
    icon: <Settings className="w-16 h-16" />,
    color: 'from-purple-500 to-purple-600',
    title: 'Panel de Administrador',
    description: 'Gestión completa: usuarios, menú, reportes y configuración'
  }
};

export function DashboardPlaceholder({ user, onLogout }: DashboardPlaceholderProps) {
  const config = roleConfig[user.role];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-[#1d2c3c] shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-[#c9b079] p-2 rounded-lg">
                <Utensils className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-white text-lg">Mariscos del Puerto</h1>
                <p className="text-[#c9b079] text-sm">{config.title}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-white text-sm">{user.name}</p>
                <p className="text-gray-400 text-xs capitalize">{user.role}</p>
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
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          {/* Welcome Section */}
          <div className="text-center mb-12">
            <div className={`inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br ${config.color} text-white rounded-full mb-6 shadow-lg`}>
              {config.icon}
            </div>
            <h2 className="text-gray-800 mb-3">¡Bienvenido, {user.name}!</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              {config.description}
            </p>
          </div>

          {/* User Info Card */}
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 mb-8 max-w-2xl mx-auto">
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-white p-3 rounded-full">
                <User className="w-8 h-8 text-[#c9b079]" />
              </div>
              <div>
                <h3 className="text-gray-800">Información del Usuario</h3>
                <p className="text-gray-600 text-sm">Detalles de tu cuenta</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-gray-500 text-sm mb-1">Usuario</p>
                <p className="text-gray-800">{user.username}</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm mb-1">Rol</p>
                <p className="text-gray-800 capitalize">{user.role}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-gray-500 text-sm mb-1">Email</p>
                <p className="text-gray-800">{user.email}</p>
              </div>
            </div>
          </div>

          {/* Coming Soon */}
          <div className="text-center bg-[#c9b079]/10 border-2 border-dashed border-[#c9b079] rounded-xl p-8">
            <div className="inline-block bg-[#c9b079] text-white px-4 py-2 rounded-full mb-4">
              En Desarrollo
            </div>
            <p className="text-gray-600 mb-2">
              El panel específico para <span className="text-[#c9b079] capitalize">{user.role}</span> está en construcción
            </p>
            <p className="text-gray-500 text-sm">
              Próximamente tendrás acceso a todas las funcionalidades específicas de tu rol
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
