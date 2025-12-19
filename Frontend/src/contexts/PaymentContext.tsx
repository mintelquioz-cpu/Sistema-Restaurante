import { createContext, useContext, useState, ReactNode } from 'react';
import { Payment, CashRegister } from '../types/payments';

interface PaymentContextType {
  payments: Payment[];
  cashRegister: CashRegister | null;
  addPayment: (payment: Payment) => void;
  openCashRegister: (cashierId: string, cashierName: string, openingAmount: number) => void;
  closeCashRegister: (actualCash: number) => void;
}

const PaymentContext = createContext<PaymentContextType | undefined>(undefined);

export function PaymentProvider({ children }: { children: ReactNode }) {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [cashRegister, setCashRegister] = useState<CashRegister | null>(null);

  const addPayment = (payment: Payment) => {
    setPayments([...payments, payment]);
    
    // Actualizar caja registradora
    if (cashRegister && !cashRegister.closedAt) {
      const newRegister = { ...cashRegister };
      newRegister.totalSales += payment.amount;
      newRegister.transactionCount += 1;
      
      switch (payment.method) {
        case 'efectivo':
          newRegister.totalCash += payment.amount;
          newRegister.expectedCash += payment.amount;
          break;
        case 'tarjeta':
          newRegister.totalCard += payment.amount;
          break;
        case 'transferencia':
          newRegister.totalTransfer += payment.amount;
          break;
        case 'qr':
          newRegister.totalQR += payment.amount;
          break;
      }
      
      setCashRegister(newRegister);
    }
  };

  const openCashRegister = (cashierId: string, cashierName: string, openingAmount: number) => {
    const newRegister: CashRegister = {
      id: `REG-${Date.now()}`,
      cashierId,
      cashierName,
      openingAmount,
      openedAt: new Date(),
      expectedCash: openingAmount,
      totalSales: 0,
      totalCash: 0,
      totalCard: 0,
      totalTransfer: 0,
      totalQR: 0,
      transactionCount: 0
    };
    setCashRegister(newRegister);
  };

  const closeCashRegister = (actualCash: number) => {
    if (cashRegister) {
      const difference = actualCash - cashRegister.expectedCash;
      setCashRegister({
        ...cashRegister,
        closedAt: new Date(),
        actualCash,
        difference
      });
    }
  };

  return (
    <PaymentContext.Provider value={{
      payments,
      cashRegister,
      addPayment,
      openCashRegister,
      closeCashRegister
    }}>
      {children}
    </PaymentContext.Provider>
  );
}

export function usePayments() {
  const context = useContext(PaymentContext);
  if (context === undefined) {
    throw new Error('usePayments must be used within a PaymentProvider');
  }
  return context;
}
