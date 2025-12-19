import { useState } from 'react';
import { UtensilsCrossed, Plus, Edit, Trash2, Search, Eye, EyeOff } from 'lucide-react';
import { useMenu } from '../../contexts/MenuContext';
import { DishModal } from './DishModal';
import { MenuItem } from '../../types/menu';

export function MenuManagement() {
  const { menuItems, deleteDish, toggleDishAvailability } = useMenu();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [showModal, setShowModal] = useState(false);
  const [editingDish, setEditingDish] = useState<MenuItem | null>(null);

  // Obtener categorías únicas
  const categories = Array.from(new Set(menuItems.map(item => item.category)));

  // Filtrar platillos
  const filteredItems = menuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || item.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  // Estadísticas
  const stats = {
    total: menuItems.length,
    available: menuItems.filter(i => i.available).length,
    unavailable: menuItems.filter(i => !i.available).length,
    avgPrice: Math.round(menuItems.reduce((sum, i) => sum + i.price, 0) / menuItems.length)
  };

  const handleAddDish = () => {
    setEditingDish(null);
    setShowModal(true);
  };

  const handleEditDish = (dish: MenuItem) => {
    setEditingDish(dish);
    setShowModal(true);
  };

  const handleDeleteDish = (dishId: string) => {
    if (confirm('¿Estás seguro de eliminar este platillo del menú?')) {
      deleteDish(dishId);
    }
  };

  const handleToggleAvailability = (dishId: string) => {
    toggleDishAvailability(dishId);
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Ceviches': 'bg-cyan-100 text-cyan-700',
      'Arroces': 'bg-yellow-100 text-yellow-700',
      'Frituras': 'bg-orange-100 text-orange-700',
      'Sopas': 'bg-red-100 text-red-700',
      'Cazuelas': 'bg-purple-100 text-purple-700',
      'Bebidas': 'bg-blue-100 text-blue-700'
    };
    return colors[category] || 'bg-gray-100 text-gray-700';
  };

  return (
    <>
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-gray-800">Gestión de Menú</h2>
          <button
            onClick={handleAddDish}
            className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Nuevo Platillo</span>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg p-4 shadow-md">
            <p className="text-gray-600 text-sm mb-1">Total Platillos</p>
            <p className="text-gray-800 text-2xl">{stats.total}</p>
          </div>
          <div className="bg-green-50 rounded-lg p-4 shadow-md">
            <p className="text-green-600 text-sm mb-1">Disponibles</p>
            <p className="text-green-800 text-2xl">{stats.available}</p>
          </div>
          <div className="bg-red-50 rounded-lg p-4 shadow-md">
            <p className="text-red-600 text-sm mb-1">No Disponibles</p>
            <p className="text-red-800 text-2xl">{stats.unavailable}</p>
          </div>
          <div className="bg-purple-50 rounded-lg p-4 shadow-md">
            <p className="text-purple-600 text-sm mb-1">Precio Promedio</p>
            <p className="text-purple-800 text-2xl">${stats.avgPrice.toLocaleString('es-CO')}</p>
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
                placeholder="Buscar platillos..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="all">Todas las categorías</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className={`bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all ${
                !item.available ? 'opacity-60' : ''
              }`}
            >
              {/* Image */}
              <div className="relative h-48 bg-gray-200">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
                {!item.available && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <span className="bg-red-500 text-white px-4 py-2 rounded-lg">
                      No Disponible
                    </span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="text-gray-800 mb-1">{item.name}</h3>
                    <span className={`inline-block px-2 py-1 rounded-full text-xs ${getCategoryColor(item.category)}`}>
                      {item.category}
                    </span>
                  </div>
                  <span className="text-[#c9b079] text-xl ml-2">
                    ${item.price.toLocaleString('es-CO')}
                  </span>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {item.description}
                </p>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleToggleAvailability(item.id)}
                    className={`flex-1 py-2 px-3 rounded-lg transition-colors flex items-center justify-center gap-2 ${
                      item.available
                        ? 'bg-green-100 text-green-700 hover:bg-green-200'
                        : 'bg-red-100 text-red-700 hover:bg-red-200'
                    }`}
                  >
                    {item.available ? (
                      <>
                        <Eye className="w-4 h-4" />
                        <span className="text-sm">Disponible</span>
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-4 h-4" />
                        <span className="text-sm">Oculto</span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => handleEditDish(item)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Editar"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteDish(item.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Eliminar"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <UtensilsCrossed className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No se encontraron platillos</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <DishModal
          dish={editingDish}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
}
