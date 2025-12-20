import { useState, useEffect } from 'react'; // Agregamos useEffect
import { Plus, Minus, Trash2, Save, X, Search, ShoppingCart } from 'lucide-react';
import { User } from '../../types/auth';
import { Order, OrderItem } from '../../types/orders';
// BORRAMOS: import { menuData } from '../../data/menu-data'; 
import { Dish } from '../../types/menu';

interface CreateOrderProps {
  tableNumber: number;
  waiter: User;
  onCreateOrder: (order: Order) => void;
  onCancel: () => void;
}

export function CreateOrder({ tableNumber, waiter, onCreateOrder, onCancel }: CreateOrderProps) {
  // ESTADO NUEVO: Aquí guardaremos los platos que vienen de la BD
  const [dbMenuData, setDbMenuData] = useState<Dish[]>([]);
  
  const [selectedItems, setSelectedItems] = useState<OrderItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [orderNotes, setOrderNotes] = useState('');

  // 1. DICCIONARIO DE CATEGORÍAS
  // Convertimos los IDs de tu BD (1, 2, 3...) a los IDs de tu Frontend
  const categoryMap: Record<number, string> = {
    1: 'entradas',       // ID 1 en BD es Entradas
    2: 'platos-fuertes', // ID 2 en BD es Platos Fuertes
    3: 'bebidas',        // ID 3 en BD es Bebidas
    4: 'postres'         // ID 4 en BD es Postres
  };

  const categories = [
    { id: 'all', label: 'Todo' },
    { id: 'entradas', label: 'Entradas' },
    { id: 'platos-fuertes', label: 'Platos Fuertes' },
    { id: 'bebidas', label: 'Bebidas' },
    { id: 'postres', label: 'Postres' }
  ];

  // 2. CARGAR DATOS DE LA BD (REEMPLAZO DE MENU-DATA)
  useEffect(() => {
    fetch('http://localhost/api/platos.php')
      .then(res => res.json())
      .then(response => {
        if (response.success) {
          // AQUÍ OCURRE LA MAGIA: Traducimos BD -> Frontend
          const adaptedDishes: Dish[] = response.data.map((dbItem: any) => ({
            id: dbItem.id_plato.toString(), // Convertimos int a string si tu frontend usa string
            name: { 
              es: dbItem.nombre_plato, 
              en: dbItem.nombre_plato // Usamos el mismo si no tienes inglés en BD
            },
            price: parseFloat(dbItem.precio),
            category: categoryMap[dbItem.id_categoria] || 'otros', // Usamos el mapa
            description: { 
              es: dbItem.descripcion || '', 
              en: dbItem.descripcion || '' 
            },
            image: '' // Si no tienes imagen en BD, dejamos vacío
          }));
          
          setDbMenuData(adaptedDishes);
        }
      })
      .catch(err => console.error("Error cargando menú:", err));
  }, []);

  // 3. FILTRADO (Usamos dbMenuData en lugar de menuData)
  const filteredDishes = dbMenuData.filter((dish) => {
    const matchesCategory = selectedCategory === 'all' || dish.category === selectedCategory;
    // Protección: verificamos que dish.name y dish.name.es existan antes de usar toLowerCase
    const nameEs = dish.name?.es || '';
    const matchesSearch = nameEs.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addItem = (dish: Dish) => {
    const existingItem = selectedItems.find(item => item.dishId === dish.id);
    
    if (existingItem) {
      setSelectedItems(selectedItems.map(item =>
        item.dishId === dish.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setSelectedItems([
        ...selectedItems,
        {
          dishId: dish.id,
          dishName: dish.name.es,
          quantity: 1,
          price: dish.price,
          notes: ''
        }
      ]);
    }
  };

  const updateQuantity = (dishId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(dishId);
    } else {
      setSelectedItems(selectedItems.map(item =>
        item.dishId === dishId
          ? { ...item, quantity: newQuantity }
          : item
      ));
    }
  };

  const updateItemNotes = (dishId: string, notes: string) => {
    setSelectedItems(selectedItems.map(item =>
      item.dishId === dishId
        ? { ...item, notes }
        : item
    ));
  };

  const removeItem = (dishId: string) => {
    setSelectedItems(selectedItems.filter(item => item.dishId !== dishId));
  };

  const calculateTotal = () => {
    return selectedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  // 4. ENVÍO DEL PEDIDO (CONECTADO AL BACKEND)
  const handleSubmit = async () => {
    if (selectedItems.length === 0) {
      alert('Debes agregar al menos un platillo al pedido');
      return;
    }

    const orderPayload = {
      tableNumber: tableNumber,
      waiter: waiter.id, 
      total: calculateTotal(),
      items: selectedItems.map(item => ({
        dishId: item.dishId, // Ahora enviamos el ID real de la BD (ej: "1")
        quantity: item.quantity,
        price: item.price
      }))
    };

    try {
      const response = await fetch('http://localhost/api/pedidos.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload)
      });

      const result = await response.json();

      if (result.success) {
        alert('¡Pedido enviado! ID: ' + result.id_pedido);
        // Actualizamos vista local...
        const newOrder: Order = {
            id: result.id_pedido.toString(),
            tableNumber,
            items: selectedItems,
            status: 'pendiente',
            paymentStatus: 'pendiente',
            waiter: waiter.id,
            waiterName: waiter.name,
            createdAt: new Date(),
            updatedAt: new Date(),
            total: calculateTotal(),
            notes: orderNotes
        };
        onCreateOrder(newOrder);
      } else {
        alert('Error: ' + result.mensaje);
      }
    } catch (error) {
      console.error("Error:", error);
      alert('Error de conexión');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* SECCIÓN DE MENÚ */}
      <div className="lg:col-span-2">
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-gray-800">Seleccionar Platillos</h2>
            <span className="text-gray-600">Mesa {tableNumber}</span>
          </div>

          {/* Buscador */}
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar platillo..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Filtro de Categorías */}
          <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          {/* Grid de Platos (Cargados de BD) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[600px] overflow-y-auto">
            {/* Si está cargando o vacío */}
            {dbMenuData.length === 0 && (
               <p className="text-gray-500 col-span-2 text-center py-4">Cargando menú de la base de datos...</p>
            )}
            
            {filteredDishes.map((dish) => {
              const itemInCart = selectedItems.find(item => item.dishId === dish.id);
              return (
                <div
                  key={dish.id}
                  className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 transition-colors cursor-pointer"
                  onClick={() => addItem(dish)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-gray-800 text-sm flex-1">{dish.name.es}</h3>
                    {itemInCart && (
                      <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full ml-2">
                        {itemInCart.quantity}
                      </span>
                    )}
                  </div>
                  <p className="text-gray-600 text-xs mb-3 line-clamp-2">
                    {dish.description.es}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-[#c9b079]">
                      ${dish.price.toLocaleString('es-CO')}
                    </span>
                    <button className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-lg transition-colors">
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* RESUMEN DEL PEDIDO (LADO DERECHO) */}
      <div className="lg:col-span-1">
        <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
          <div className="flex items-center gap-2 mb-6">
            <ShoppingCart className="w-5 h-5 text-blue-500" />
            <h3 className="text-gray-800">Resumen del Pedido</h3>
          </div>

          {selectedItems.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <ShoppingCart className="w-12 h-12 mx-auto mb-2 text-gray-300" />
              <p className="text-sm">No hay items seleccionados</p>
            </div>
          ) : (
            <>
              <div className="space-y-4 mb-6 max-h-[400px] overflow-y-auto">
                {selectedItems.map((item) => (
                  <div key={item.dishId} className="border border-gray-200 rounded-lg p-3">
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-gray-800 text-sm flex-1">{item.dishName}</span>
                      <button
                        onClick={() => removeItem(item.dishId)}
                        className="text-red-500 hover:text-red-600 ml-2"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.dishId, item.quantity - 1)}
                          className="bg-gray-100 hover:bg-gray-200 p-1 rounded"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="text-gray-700 w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.dishId, item.quantity + 1)}
                          className="bg-gray-100 hover:bg-gray-200 p-1 rounded"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <span className="text-gray-800">
                        ${(item.price * item.quantity).toLocaleString('es-CO')}
                      </span>
                    </div>

                    <input
                      type="text"
                      value={item.notes}
                      onChange={(e) => updateItemNotes(item.dishId, e.target.value)}
                      placeholder="Notas especiales..."
                      className="w-full text-xs px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                ))}
              </div>

              {/* Order Notes */}
              <div className="mb-4">
                <label className="block text-gray-700 text-sm mb-2">
                  Notas del Pedido (opcional)
                </label>
                <textarea
                  value={orderNotes}
                  onChange={(e) => setOrderNotes(e.target.value)}
                  placeholder="Ej: Cliente con alergia a mariscos"
                  rows={2}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>

              {/* Total */}
              <div className="border-t border-gray-200 pt-4 mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="text-gray-800">
                    ${calculateTotal().toLocaleString('es-CO')}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-800">Total</span>
                  <span className="text-[#c9b079] text-2xl">
                    ${calculateTotal().toLocaleString('es-CO')}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-2">
                <button
                  onClick={handleSubmit}
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <Save className="w-5 h-5" />
                  <span>Crear Pedido</span>
                </button>
                <button
                  onClick={onCancel}
                  className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <X className="w-5 h-5" />
                  <span>Cancelar</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}