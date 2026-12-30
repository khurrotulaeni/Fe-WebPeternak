
import { api } from './api';

export type PaymentStatus =
  | 'pending'
  | 'paid'
  | 'failed'
  | 'expired'
  | 'cancelled';

export type AdminPayment = {
  id: string | number;
  orderId: string | number;
  transactionId: string | null;
  status: PaymentStatus;
  paymentType: string | null;
  grossAmount: number | string;
  paidAt: string | null;
  createdAt: string;
  order?: {
    id: string | number;
    orderNumber: string;
    totalAmount: number | string;
    buyer?: {
      id: number;
      name: string;
      email: string;
    };
  };
};

export type PaymentToken = {
  snapToken: string;
  redirectUrl: string;
  expiresAt: string;
};

export const getAdminPayments = () =>
  api<AdminPayment[]>('/payments/admin/all');

export const createPayment = (orderId: number) =>
  api<PaymentToken>(`/payments/${orderId}`, {
    method: 'POST',
  });
