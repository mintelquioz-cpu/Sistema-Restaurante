export type OrderStatus = 'pendiente' | 'en-preparacion' | 'listo' | 'entregado' | 'cancelado';
export type TableStatus = 'disponible' | 'ocupada' | 'reservada';
export type PaymentStatus = 'pendiente' | 'pagado' | 'cancelado';

export interface OrderItem {
  dishId: string;
  dishName: string;
  quantity: number;
  price: number;
  notes?: string;
}

export interface Order {
  id: string;
  tableNumber: number;
  items: OrderItem[];
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  waiter: string; // ID del mesero
  waiterName: string;
  createdAt: Date;
  updatedAt: Date;
  total: number;
  notes?: string;
}

export interface Table {
  number: number;
  status: TableStatus;
  capacity: number;
  currentOrderId?: string;
}
