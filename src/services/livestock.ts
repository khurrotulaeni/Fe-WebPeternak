
import { api } from './api';

export type LivestockStatus =
  | 'pending_verification'
  | 'available'
  | 'reserved'
  | 'sold'
  | 'inactive';

export type LivestockType = 'sapi' | 'kambing' | 'domba' | 'kerbau';

export type LivestockImage = {
  id: number;
  url?: string;
  imageUrl?: string;
};

export type AdminLivestock = {
  id: number;
  title: string;
  description?: string | null;
  type: LivestockType;
  breed?: string | null;
  price: string | number;
  weightKg?: string | number | null;
  ageMonths?: number | null;
  gender?: string | null;
  healthNote?: string | null;
  location?: string | null;
  status: LivestockStatus;
  verificationNote?: string | null;
  verifiedAt?: string | null;
  createdAt: string;
  seller: {
    id: number;
    storeName: string;
    status?: string;
  };
  images: LivestockImage[];
};

export type VerifyLivestockPayload = {
  isApproved: boolean;
  note?: string;
};

export const getAllLivestock = (status?: LivestockStatus) => {
  const query = status ? `?status=${status}` : '';

  return api<AdminLivestock[]>(`/livestock/admin/all${query}`);
};

export const getPendingLivestock = () => {
  return api<AdminLivestock[]>('/livestock/admin/pending');
};

export const getLivestockDetail = (id: number) => {
  return api<AdminLivestock>(`/livestock/${id}`);
};

export const verifyLivestock = (
  id: number,
  payload: VerifyLivestockPayload,
) => {
  return api<AdminLivestock>(`/livestock/admin/${id}/verify`, {
    method: 'PATCH',
    body: payload,
  });
};
