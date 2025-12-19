import { useState } from 'react';
import { Users, Plus, Edit, Trash2, Power, Mail, Phone, Search } from 'lucide-react';
import { useUsers } from '../../contexts/UserContext';
import { UserModal } from './UserModal';
import { User } from '../../types/auth';

export function UserManagement() {
  const { users, deleteUser, toggleUserStatus } = useUsers();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState<string>('all');
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  // Filtrar usuarios
  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    return matchesSearch && matchesRole;
  });

  // Contar usuarios por rol
  const userCounts = {
    total: users.length,
    mesero: users.filter(u => u.role === 'mesero').length,
    cocinero: users.filter(u => u.role === 'cocinero').length,
    cajero: users.filter(u => u.role === 'cajero').length,
    administrador: users.filter(u => u.role === 'administrador').length,
    active: users.filter(u => u.isActive).length,
    inactive: users.filter(u => !u.isActive).length
  };

  const handleAddUser = () => {
    setEditingUser(null);
    setShowModal(true);
  };

  const handleEditUser = (user: User) => {
    setEditingUser(user);
    setShowModal(true);
  };

  const handleDeleteUser = (userId: string) => {
    if (confirm('¿Estás seguro de eliminar este usuario? Esta acción no se puede deshacer.')) {
      deleteUser(userId);
    }
  };

  const handleToggleStatus = (userId: string) => {
    toggleUserStatus(userId);
  };

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'administrador':
        return 'bg-purple-100 text-purple-700';
      case 'mesero':
        return 'bg-blue-100 text-blue-700';
      case 'cocinero':
        return 'bg-orange-100 text-orange-700';
      case 'cajero':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'administrador':
        return 'Administrador';
      case 'mesero':
        return 'Mesero';
      case 'cocinero':
        return 'Cocinero';
      case 'cajero':
        return 'Cajero';
      default:
        return role;
    }
  };

  return (
    <>
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-gray-800">Gestión de Usuarios</h2>
          <button
            onClick={handleAddUser}
            className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Nuevo Usuario</span>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-6">
          <div className="bg-white rounded-lg p-4 shadow-md">
            <div className="flex items-center gap-2 mb-1">
              <Users className="w-4 h-4 text-gray-500" />
              <span className="text-gray-600 text-sm">Total</span>
            </div>
            <p className="text-gray-800 text-2xl">{userCounts.total}</p>
          </div>
          <div className="bg-blue-50 rounded-lg p-4 shadow-md">
            <p className="text-blue-600 text-sm mb-1">Meseros</p>
            <p className="text-blue-800 text-2xl">{userCounts.mesero}</p>
          </div>
          <div className="bg-orange-50 rounded-lg p-4 shadow-md">
            <p className="text-orange-600 text-sm mb-1">Cocineros</p>
            <p className="text-orange-800 text-2xl">{userCounts.cocinero}</p>
          </div>
          <div className="bg-green-50 rounded-lg p-4 shadow-md">
            <p className="text-green-600 text-sm mb-1">Cajeros</p>
            <p className="text-green-800 text-2xl">{userCounts.cajero}</p>
          </div>
          <div className="bg-purple-50 rounded-lg p-4 shadow-md">
            <p className="text-purple-600 text-sm mb-1">Admins</p>
            <p className="text-purple-800 text-2xl">{userCounts.administrador}</p>
          </div>
          <div className="bg-green-50 rounded-lg p-4 shadow-md">
            <p className="text-green-600 text-sm mb-1">Activos</p>
            <p className="text-green-800 text-2xl">{userCounts.active}</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar por nombre, usuario o email..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <select
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="all">Todos los roles</option>
                <option value="mesero">Meseros</option>
                <option value="cocinero">Cocineros</option>
                <option value="cajero">Cajeros</option>
                <option value="administrador">Administradores</option>
              </select>
            </div>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                    Usuario
                  </th>
                  <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                    Rol
                  </th>
                  <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                    Contacto
                  </th>
                  <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                    Estado
                  </th>
                  <th className="px-6 py-3 text-right text-xs text-gray-600 uppercase tracking-wider">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-gray-800">{user.name}</p>
                        <p className="text-gray-500 text-sm">@{user.username}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-sm ${getRoleBadgeColor(user.role)}`}>
                        {getRoleLabel(user.role)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        {user.email && (
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Mail className="w-4 h-4" />
                            <span>{user.email}</span>
                          </div>
                        )}
                        {user.phone && (
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Phone className="w-4 h-4" />
                            <span>{user.phone}</span>
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleToggleStatus(user.id)}
                        className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm transition-colors ${
                          user.isActive
                            ? 'bg-green-100 text-green-700 hover:bg-green-200'
                            : 'bg-red-100 text-red-700 hover:bg-red-200'
                        }`}
                      >
                        <Power className="w-4 h-4" />
                        <span>{user.isActive ? 'Activo' : 'Inactivo'}</span>
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleEditUser(user)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Editar"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteUser(user.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Eliminar"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredUsers.length === 0 && (
            <div className="text-center py-12">
              <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No se encontraron usuarios</p>
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <UserModal
          user={editingUser}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
}
