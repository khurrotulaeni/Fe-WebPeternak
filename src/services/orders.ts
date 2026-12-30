
import { api } from './api';

export type OrderStatus =
  | 'pending'
  | 'paid'
  | 'processing'
  | 'shipped'
  | 'completed'
  | 'cancelled'
  | 'expired';

export type AdminOrder = {
  id: number;
  orderNumber: string;
  buyer?: {
    id: number;
    name: string;
    email: string;
  };
  totalAmount: number | string;
  status: OrderStatus;
  orderType: string;
  shippingAddress: string | null;
  notes: string | null;
  createdAt: string;
  items: {
    id: number;
    quantity: number;
    price: number | string;
    subtotal: number | string;
    livestock?: {
      id: number;
      title: string;
      type: string;
      seller?: {
        storeName: string;
        user?: {
          name: string;
        };
      };
    };
  }[];
};

export const getAdminOrders = () =>
  api<AdminOrder[]>('/orders/admin/all');
