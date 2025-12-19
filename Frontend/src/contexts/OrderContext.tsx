import { createContext, useContext, useState, ReactNode } from 'react';
import { Order, Table } from '../types/orders';
import { initialTablesData } from '../data/tables-data';
import { initialOrdersData } from '../data/orders-data';

interface OrderContextType {
  orders: Order[];
  tables: Table[];
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, newStatus: Order['status']) => void;
  cancelOrder: (orderId: string) => void;
  completeOrder: (orderId: string) => void;
  updatePaymentStatus: (orderId: string, newStatus: Order['paymentStatus']) => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>(initialOrdersData);
  const [tables, setTables] = useState<Table[]>(initialTablesData);

  const addOrder = (newOrder: Order) => {
    setOrders([...orders, newOrder]);
    
    // Actualizar estado de la mesa
    setTables(tables.map(table => 
      table.number === newOrder.tableNumber
        ? { ...table, status: 'ocupada', currentOrderId: newOrder.id }
        : table
    ));
  };

  const updateOrderStatus = (orderId: string, newStatus: Order['status']) => {
    setOrders(orders.map(order => 
      order.id === orderId 
        ? { ...order, status: newStatus, updatedAt: new Date() }
        : order
    ));
  };

  const cancelOrder = (orderId: string) => {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    setOrders(orders.map(o => 
      o.id === orderId 
        ? { ...o, status: 'cancelado', paymentStatus: 'cancelado', updatedAt: new Date() }
        : o
    ));

    // Liberar mesa
    setTables(tables.map(table => 
      table.number === order.tableNumber
        ? { ...table, status: 'disponible', currentOrderId: undefined }
        : table
    ));
  };

  const completeOrder = (orderId: string) => {
    setOrders(orders.map(o => 
      o.id === orderId 
        ? { ...o, status: 'entregado', updatedAt: new Date() }
        : o
    ));
  };

  const updatePaymentStatus = (orderId: string, newStatus: Order['paymentStatus']) => {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    setOrders(orders.map(o => 
      o.id === orderId 
        ? { ...o, paymentStatus: newStatus, updatedAt: new Date() }
        : o
    ));

    // Si se completa el pago, liberar la mesa
    if (newStatus === 'pagado') {
      setTables(tables.map(table => 
        table.number === order.tableNumber
          ? { ...table, status: 'disponible', currentOrderId: undefined }
          : table
      ));
    }
  };

  return (
    <OrderContext.Provider value={{
      orders,
      tables,
      addOrder,
      updateOrderStatus,
      cancelOrder,
      completeOrder,
      updatePaymentStatus
    }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrderContext);
  if (context === undefined) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
}
