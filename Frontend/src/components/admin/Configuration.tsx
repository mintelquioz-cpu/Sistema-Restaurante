import { useState } from 'react';
import { Store, MapPin, Phone, Mail, Clock, Save } from 'lucide-react';

export function Configuration() {
  const [config, setConfig] = useState({
    restaurantName: 'Mariscos del Puerto',
    address: 'Calle 45 #23-12, Barranquilla, Colombia',
    phone: '(605) 123-4567',
    email: 'info@mariscospuerto.com',
    openingHours: {
      weekdays: '11:00 AM - 10:00 PM',
      weekends: '11:00 AM - 11:00 PM'
    },
    taxes: {
      iva: '19',
      propina: '10'
    },
    tables: '12',
    primaryColor: '#c9b079',
    secondaryColor: '#1d2c3c'
  });

  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    // Simular guardado
    setTimeout(() => {
      alert('Configuración guardada exitosamente');
      setIsSaving(false);
    }, 1000);
  };

  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-gray-800">Configuración del Restaurante</h2>
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2 disabled:bg-gray-300"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? 'Guardando...' : 'Guardar Cambios'}</span>
        </button>
      </div>

      <div className="space-y-6">
        {/* Restaurant Info */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-gray-800 mb-4 flex items-center gap-2">
            <Store className="w-5 h-5 text-purple-500" />
            <span>Información del Restaurante</span>
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-gray-700 mb-2">Nombre del Restaurante</label>
              <input
                type="text"
                value={config.restaurantName}
                onChange={(e) => setConfig({ ...config, restaurantName: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2 flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Dirección</span>
              </label>
              <input
                type="text"
                value={config.address}
                onChange={(e) => setConfig({ ...config, address: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-2 flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>Teléfono</span>
                </label>
                <input
                  type="tel"
                  value={config.phone}
                  onChange={(e) => setConfig({ ...config, phone: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2 flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>Email</span>
                </label>
                <input
                  type="email"
                  value={config.email}
                  onChange={(e) => setConfig({ ...config, email: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Hours */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-gray-800 mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-purple-500" />
            <span>Horarios de Atención</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 mb-2">Lunes a Viernes</label>
              <input
                type="text"
                value={config.openingHours.weekdays}
                onChange={(e) => setConfig({ 
                  ...config, 
                  openingHours: { ...config.openingHours, weekdays: e.target.value }
                })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Sábado y Domingo</label>
              <input
                type="text"
                value={config.openingHours.weekends}
                onChange={(e) => setConfig({ 
                  ...config, 
                  openingHours: { ...config.openingHours, weekends: e.target.value }
                })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>
        </div>

        {/* Taxes & Settings */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-gray-800 mb-4">Impuestos y Configuración</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-gray-700 mb-2">IVA (%)</label>
              <input
                type="number"
                value={config.taxes.iva}
                onChange={(e) => setConfig({ 
                  ...config, 
                  taxes: { ...config.taxes, iva: e.target.value }
                })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                min="0"
                max="100"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Propina Sugerida (%)</label>
              <input
                type="number"
                value={config.taxes.propina}
                onChange={(e) => setConfig({ 
                  ...config, 
                  taxes: { ...config.taxes, propina: e.target.value }
                })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                min="0"
                max="100"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Número de Mesas</label>
              <input
                type="number"
                value={config.tables}
                onChange={(e) => setConfig({ ...config, tables: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                min="1"
              />
            </div>
          </div>
        </div>

        {/* Colors */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-gray-800 mb-4">Colores del Tema</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 mb-2">Color Primario (Dorado)</label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={config.primaryColor}
                  onChange={(e) => setConfig({ ...config, primaryColor: e.target.value })}
                  className="w-16 h-10 rounded cursor-pointer"
                />
                <input
                  type="text"
                  value={config.primaryColor}
                  onChange={(e) => setConfig({ ...config, primaryColor: e.target.value })}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Color Secundario (Azul Oscuro)</label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={config.secondaryColor}
                  onChange={(e) => setConfig({ ...config, secondaryColor: e.target.value })}
                  className="w-16 h-10 rounded cursor-pointer"
                />
                <input
                  type="text"
                  value={config.secondaryColor}
                  onChange={(e) => setConfig({ ...config, secondaryColor: e.target.value })}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Info Box */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-blue-800 text-sm">
            <span className="font-semibold">Nota:</span> Los cambios en la configuración se aplicarán inmediatamente en todo el sistema. Asegúrate de revisar cuidadosamente antes de guardar.
          </p>
        </div>
      </div>
    </div>
  );
}
