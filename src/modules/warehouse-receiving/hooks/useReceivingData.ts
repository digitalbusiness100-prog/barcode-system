import { useState } from 'react';
import type { ReceivingOrder } from '../types/receiving';

const initialOrders: ReceivingOrder[] = [];

export function useReceivingData() {
  const [orders, setOrders] = useState<ReceivingOrder[]>(initialOrders);

  function createOrder(order: Omit<ReceivingOrder, 'id' | 'status'>) {
    const newOrder: ReceivingOrder = {
      id: `R-${Date.now()}`,
      status: 'Pending',
      ...order
    };

    setOrders((current) => [newOrder, ...current]);
  }

  return {
    orders,
    createOrder
  };
}
