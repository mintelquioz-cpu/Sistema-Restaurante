export type PaymentMethod = 'efectivo' | 'tarjeta' | 'transferencia' | 'qr';

export interface Payment {
  id: string;
  orderId: string;
  tableNumber: number;
  amount: number;
  method: PaymentMethod;
  cashierId: string;
  cashierName: string;
  createdAt: Date;
  receivedAmount?: number; // Para efectivo
  changeAmount?: number; // Para efectivo
}

export interface CashRegister {
  id: string;
  cashierId: string;
  cashierName: string;
  openingAmount: number;
  openedAt: Date;
  closedAt?: Date;
  expectedCash: number;
  actualCash?: number;
  difference?: number;
  totalSales: number;
  totalCash: number;
  totalCard: number;
  totalTransfer: number;
  totalQR: number;
  transactionCount: number;
}
