import { api } from './api';

export type AdminFarmer = {
  id: number;
  userId?: number;
  storeName?: string;
  description?: string;
  status: 'pending' | 'verified' | 'rejected';
  createdAt?: string;
};

export const getAdminFarmers = (status?: AdminFarmer['status']) => {
  const query = status ? `?status=${status}` : '';

  return api<AdminFarmer[]>(`/farmers/admin/applications${query}`);
};