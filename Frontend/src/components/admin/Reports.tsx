import { useState } from 'react';
import { TrendingUp, DollarSign, ShoppingBag, Users, Calendar } from 'lucide-react';
import { usePayments } from '../../contexts/PaymentContext';
import { useOrders } from '../../contexts/OrderContext';

export function Reports() {
  const { payments } = usePayments();
  const { orders } = useOrders();
  const [period, setPeriod] = useState<'today' | 'week' | 'month'>('today');

  // Función para filtrar por período
  const getDateRange = () => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    
    switch (period) {
      case 'today':
        return { start: today, end: now };
      case 'week':
        const weekStart = new Date(today);
        weekStart.setDate(today.getDate() - 7);
        return { start: weekStart, end: now };
      case 'month':
        const monthStart = new Date(today);
        monthStart.setDate(today.getDate() - 30);
        return { start: monthStart, end: now };
    }
  };

  const { start, end } = getDateRange();
  
  // Filtrar datos por período
  const periodPayments = payments.filter(p => {
    const date = new Date(p.createdAt);
    return date >= start && date <= end;
  });

  const periodOrders = orders.filter(o => {
    const date = new Date(o.createdAt);
    return date >= start && date <= end;
  });

  // Calcular estadísticas
  const totalRevenue = periodPayments.reduce((sum, p) => sum + p.amount, 0);
  const totalOrders = periodOrders.length;
  const completedOrders = periodOrders.filter(o => o.paymentStatus === 'pagado').length;
  const avgOrderValue = completedOrders > 0 ? totalRevenue / completedOrders : 0;

  // Ventas por método de pago
  const paymentMethods = {
    efectivo: periodPayments.filter(p => p.method === 'efectivo').reduce((sum, p) => sum + p.amount, 0),
    tarjeta: periodPayments.filter(p => p.method === 'tarjeta').reduce((sum, p) => sum + p.amount, 0),
    transferencia: periodPayments.filter(p => p.method === 'transferencia').reduce((sum, p) => sum + p.amount, 0),
    qr: periodPayments.filter(p => p.method === 'qr').reduce((sum, p) => sum + p.amount, 0)
  };

  // Platillos más vendidos
  const dishSales = periodOrders
    .flatMap(o => o.items)
    .reduce((acc, item) => {
      const existing = acc.find(i => i.dishId === item.dishId);
      if (existing) {
        existing.quantity += item.quantity;
        existing.revenue += item.price * item.quantity;
      } else {
        acc.push({
          dishId: item.dishId,
          dishName: item.dishName,
          quantity: item.quantity,
          revenue: item.price * item.quantity
        });
      }
      return acc;
    }, [] as Array<{ dishId: string; dishName: string; quantity: number; revenue: number }>)
    .sort((a, b) => b.quantity - a.quantity)
    .slice(0, 10);

  // Órdenes por estado
  const ordersByStatus = {
    pendiente: periodOrders.filter(o => o.status === 'pendiente').length,
    enPreparacion: periodOrders.filter(o => o.status === 'en-preparacion').length,
    listo: periodOrders.filter(o => o.status === 'listo').length,
    entregado: periodOrders.filter(o => o.status === 'entregado').length,
    cancelado: periodOrders.filter(o => o.status === 'cancelado').length
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-gray-800">Reportes y Estadísticas</h2>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPeriod('today')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              period === 'today'
                ? 'bg-purple-500 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            Hoy
          </button>
          <button
            onClick={() => setPeriod('week')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              period === 'week'
                ? 'bg-purple-500 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            7 Días
          </button>
          <button
            onClick={() => setPeriod('month')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              period === 'month'
                ? 'bg-purple-500 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            30 Días
          </button>
        </div>
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <DollarSign className="w-8 h-8 text-white/80" />
            <TrendingUp className="w-6 h-6 text-white/60" />
          </div>
          <p className="text-green-100 text-sm mb-1">Ingresos Totales</p>
          <p className="text-3xl">${totalRevenue.toLocaleString('es-CO')}</p>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <ShoppingBag className="w-8 h-8 text-white/80" />
          </div>
          <p className="text-blue-100 text-sm mb-1">Órdenes Totales</p>
          <p className="text-3xl">{totalOrders}</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <DollarSign className="w-8 h-8 text-white/80" />
          </div>
          <p className="text-purple-100 text-sm mb-1">Ticket Promedio</p>
          <p className="text-3xl">${Math.round(avgOrderValue).toLocaleString('es-CO')}</p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <Users className="w-8 h-8 text-white/80" />
          </div>
          <p className="text-orange-100 text-sm mb-1">Órdenes Completadas</p>
          <p className="text-3xl">{completedOrders}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Payment Methods */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-gray-800 mb-4">Ventas por Método de Pago</h3>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600">Efectivo</span>
                <span className="text-gray-800">${paymentMethods.efectivo.toLocaleString('es-CO')}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full"
                  style={{
                    width: `${totalRevenue > 0 ? (paymentMethods.efectivo / totalRevenue) * 100 : 0}%`
                  }}
                />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600">Tarjeta</span>
                <span className="text-gray-800">${paymentMethods.tarjeta.toLocaleString('es-CO')}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-500 h-2 rounded-full"
                  style={{
                    width: `${totalRevenue > 0 ? (paymentMethods.tarjeta / totalRevenue) * 100 : 0}%`
                  }}
                />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600">Transferencia</span>
                <span className="text-gray-800">${paymentMethods.transferencia.toLocaleString('es-CO')}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-purple-500 h-2 rounded-full"
                  style={{
                    width: `${totalRevenue > 0 ? (paymentMethods.transferencia / totalRevenue) * 100 : 0}%`
                  }}
                />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600">QR</span>
                <span className="text-gray-800">${paymentMethods.qr.toLocaleString('es-CO')}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-orange-500 h-2 rounded-full"
                  style={{
                    width: `${totalRevenue > 0 ? (paymentMethods.qr / totalRevenue) * 100 : 0}%`
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Order Status */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-gray-800 mb-4">Órdenes por Estado</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
              <span className="text-yellow-700">Pendientes</span>
              <span className="text-yellow-800 text-xl">{ordersByStatus.pendiente}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
              <span className="text-orange-700">En Preparación</span>
              <span className="text-orange-800 text-xl">{ordersByStatus.enPreparacion}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <span className="text-green-700">Listos</span>
              <span className="text-green-800 text-xl">{ordersByStatus.listo}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <span className="text-blue-700">Entregados</span>
              <span className="text-blue-800 text-xl">{ordersByStatus.entregado}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
              <span className="text-red-700">Cancelados</span>
              <span className="text-red-800 text-xl">{ordersByStatus.cancelado}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Top Dishes */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-gray-800 mb-4">Top 10 Platillos Más Vendidos</h3>
        {dishSales.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase">#</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase">Platillo</th>
                  <th className="px-4 py-3 text-right text-xs text-gray-600 uppercase">Cantidad</th>
                  <th className="px-4 py-3 text-right text-xs text-gray-600 uppercase">Ingresos</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {dishSales.map((dish, index) => (
                  <tr key={dish.dishId} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-gray-600">{index + 1}</td>
                    <td className="px-4 py-3 text-gray-800">{dish.dishName}</td>
                    <td className="px-4 py-3 text-right text-gray-800">{dish.quantity}</td>
                    <td className="px-4 py-3 text-right text-[#c9b079]">
                      ${dish.revenue.toLocaleString('es-CO')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-600 text-center py-8">No hay datos de ventas en este período</p>
        )}
      </div>
    </div>
  );
}
