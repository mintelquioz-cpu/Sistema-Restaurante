import { useState } from 'react';
import { X, UtensilsCrossed, DollarSign, FileText, Tag, Image } from 'lucide-react';
import { MenuItem } from '../../types/menu';
import { useMenu } from '../../contexts/MenuContext';

interface DishModalProps {
  dish: MenuItem | null;
  onClose: () => void;
}

export function DishModal({ dish, onClose }: DishModalProps) {
  const { addDish, updateDish } = useMenu();
  const isEditing = !!dish;

  const [formData, setFormData] = useState({
    name: dish?.name || '',
    description: dish?.description || '',
    price: dish?.price?.toString() || '',
    category: dish?.category || 'Ceviches',
    image: dish?.image || '',
    available: dish?.available ?? true
  });

  const categories = ['Ceviches', 'Arroces', 'Frituras', 'Sopas', 'Cazuelas', 'Bebidas'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validaciones
    if (!formData.name || !formData.description || !formData.price || !formData.category) {
      alert('Por favor completa todos los campos obligatorios');
      return;
    }

    const price = parseFloat(formData.price);
    if (isNaN(price) || price <= 0) {
      alert('Por favor ingresa un precio válido');
      return;
    }

    if (isEditing && dish) {
      // Actualizar platillo existente
      updateDish(dish.id, {
        name: formData.name,
        description: formData.description,
        price,
        category: formData.category,
        image: formData.image || dish.image,
        available: formData.available
      });
    } else {
      // Crear nuevo platillo
      const newDish: MenuItem = {
        id: `dish-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        name: formData.name,
        description: formData.description,
        price,
        category: formData.category,
        image: formData.image || 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80',
        available: formData.available
      };

      addDish(newDish);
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
                {isEditing ? 'Editar Platillo' : 'Nuevo Platillo'}
              </h2>
              <p className="text-purple-100 text-sm">
                {isEditing ? 'Modifica la información del platillo' : 'Agrega un nuevo platillo al menú'}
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
          <div className="space-y-6">
            {/* Name */}
            <div>
              <label className="block text-gray-700 mb-2">
                <span className="flex items-center gap-2">
                  <UtensilsCrossed className="w-4 h-4" />
                  <span>Nombre del Platillo *</span>
                </span>
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Ej: Ceviche de Camarón"
                required
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-gray-700 mb-2">
                <span className="flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  <span>Descripción *</span>
                </span>
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 h-24 resize-none"
                placeholder="Describe los ingredientes y características del platillo..."
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Price */}
              <div>
                <label className="block text-gray-700 mb-2">
                  <span className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4" />
                    <span>Precio (COP) *</span>
                  </span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                    $
                  </span>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="0"
                    step="1000"
                    min="0"
                    required
                  />
                </div>
              </div>

              {/* Category */}
              <div>
                <label className="block text-gray-700 mb-2">
                  <span className="flex items-center gap-2">
                    <Tag className="w-4 h-4" />
                    <span>Categoría *</span>
                  </span>
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  required
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Image URL */}
            <div>
              <label className="block text-gray-700 mb-2">
                <span className="flex items-center gap-2">
                  <Image className="w-4 h-4" />
                  <span>URL de Imagen</span>
                </span>
              </label>
              <input
                type="url"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="https://..."
              />
              <p className="text-gray-500 text-sm mt-1">
                Si no proporcionas una imagen, se usará una imagen predeterminada
              </p>
            </div>

            {/* Image Preview */}
            {formData.image && (
              <div>
                <label className="block text-gray-700 mb-2">Vista Previa</label>
                <div className="w-full h-48 bg-gray-100 rounded-lg overflow-hidden">
                  <img
                    src={formData.image}
                    alt="Preview"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80';
                    }}
                  />
                </div>
              </div>
            )}

            {/* Availability */}
            <div>
              <label className="block text-gray-700 mb-2">Disponibilidad</label>
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="availability"
                    checked={formData.available}
                    onChange={() => setFormData({ ...formData, available: true })}
                    className="w-4 h-4 text-purple-500"
                  />
                  <span className="text-gray-700">Disponible</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="availability"
                    checked={!formData.available}
                    onChange={() => setFormData({ ...formData, available: false })}
                    className="w-4 h-4 text-purple-500"
                  />
                  <span className="text-gray-700">No Disponible</span>
                </label>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 mt-6">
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
              {isEditing ? 'Guardar Cambios' : 'Agregar Platillo'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
