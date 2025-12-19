import { useState, useEffect } from 'react';
import { X, User as UserIcon, Lock, Mail, Phone, Shield } from 'lucide-react';
import { User } from '../../types/auth';
import { useUsers } from '../../contexts/UserContext';

interface UserModalProps {
  user: User | null;
  onClose: () => void;
}

export function UserModal({ user, onClose }: UserModalProps) {
  const { addUser, updateUser } = useUsers();
  const isEditing = !!user;

  const [formData, setFormData] = useState({
    name: user?.name || '',
    username: user?.username || '',
    password: '',
    email: user?.email || '',
    phone: user?.phone || '',
    role: user?.role || 'mesero',
    isActive: user?.isActive ?? true
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validaciones
    if (!formData.name || !formData.username || !formData.role) {
      alert('Por favor completa los campos obligatorios');
      return;
    }

    if (!isEditing && !formData.password) {
      alert('La contraseña es obligatoria para nuevos usuarios');
      return;
    }

    if (isEditing && user) {
      // Actualizar usuario existente
      const updates: Partial<User> = {
        name: formData.name,
        username: formData.username,
        email: formData.email,
        phone: formData.phone,
        role: formData.role as User['role'],
        isActive: formData.isActive
      };

      if (formData.password) {
        updates.password = formData.password;
      }

      updateUser(user.id, updates);
    } else {
      // Crear nuevo usuario
      const newUser: User = {
        id: `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        name: formData.name,
        username: formData.username,
        password: formData.password,
        email: formData.email,
        phone: formData.phone,
        role: formData.role as User['role'],
        isActive: formData.isActive
      };

      addUser(newUser);
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6 sticky top-0">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl mb-1">
                {isEditing ? 'Editar Usuario' : 'Nuevo Usuario'}
              </h2>
              <p className="text-purple-100 text-sm">
                {isEditing ? 'Modifica la información del usuario' : 'Completa los datos del nuevo usuario'}
              </p>
            </div>
            <button
              onClick={onClose}
              className="bg-white/20 hover:bg-white/30 p-2 rounded-lg transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Name */}
            <div className="md:col-span-2">
              <label className="block text-gray-700 mb-2">
                <span className="flex items-center gap-2">
                  <UserIcon className="w-4 h-4" />
                  <span>Nombre Completo *</span>
                </span>
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              />
            </div>

            {/* Username */}
            <div>
              <label className="block text-gray-700 mb-2">
                <span className="flex items-center gap-2">
                  <UserIcon className="w-4 h-4" />
                  <span>Usuario *</span>
                </span>
              </label>
              <input
                type="text"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-gray-700 mb-2">
                <span className="flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  <span>Contraseña {isEditing && '(dejar vacío para no cambiar)'}</span>
                </span>
              </label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                required={!isEditing}
              />
            </div>

            {/* Role */}
            <div>
              <label className="block text-gray-700 mb-2">
                <span className="flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  <span>Rol *</span>
                </span>
              </label>
              <select
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              >
                <option value="mesero">Mesero</option>
                <option value="cocinero">Cocinero</option>
                <option value="cajero">Cajero</option>
                <option value="administrador">Administrador</option>
              </select>
            </div>

            {/* Status */}
            <div>
              <label className="block text-gray-700 mb-2">Estado</label>
              <div className="flex items-center gap-4 pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="status"
                    checked={formData.isActive}
                    onChange={() => setFormData({ ...formData, isActive: true })}
                    className="w-4 h-4 text-purple-500"
                  />
                  <span className="text-gray-700">Activo</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="status"
                    checked={!formData.isActive}
                    onChange={() => setFormData({ ...formData, isActive: false })}
                    className="w-4 h-4 text-purple-500"
                  />
                  <span className="text-gray-700">Inactivo</span>
                </label>
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-700 mb-2">
                <span className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>Email</span>
                </span>
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-gray-700 mb-2">
                <span className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>Teléfono</span>
                </span>
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-lg transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 bg-purple-500 hover:bg-purple-600 text-white py-3 rounded-lg transition-colors"
            >
              {isEditing ? 'Guardar Cambios' : 'Crear Usuario'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
