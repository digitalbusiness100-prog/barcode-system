export interface ReceivingItem {
  sku: string;
  quantity: number;
}

export interface ReceivingOrder {
  id: string;
  supplier: string;
  status: 'Pending' | 'Received' | 'Cancelled';
  items: ReceivingItem[];
}
