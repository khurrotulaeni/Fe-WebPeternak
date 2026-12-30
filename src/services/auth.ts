import { api, ApiError, setToken } from './api';

export type UserRole = 'customer' | 'farmer' | 'admin';

export type User = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  role: UserRole;
};

export type FarmerProfile = {
  id: number;
  userId: number;
  storeName: string;
  description: string | null;
  ktpNumber: string | null;
  nibNumber: string | null;
  status: 'pending' | 'verified' | 'rejected';
  createdAt: string;
  user?: User;
};

type AuthResult = {
  user: User;
  accessToken: string;
};

export type RegisterInput = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone?: string;
};

export type ApplyFarmerInput = {
  storeName: string;
  description?: string;
  ktpNumber?: string;
  nibNumber?: string;
};

async function authenticate(path: string, body: unknown): Promise<User> {
  const result = await api<AuthResult>(path, { method: 'POST', body });
  setToken(result.accessToken);
  return result.user;
}

export const login = (email: string, password: string) =>
  authenticate('/auth/login', { email, password });

export const register = (input: RegisterInput) =>
  authenticate('/auth/register', input);

export const getMe = () => api<User>('/users/me');

// BE membalas 404 jika user belum pernah mengajukan diri.
export async function getMyFarmerProfile(): Promise<FarmerProfile | null> {
  try {
    return await api<FarmerProfile>('/farmers/me');
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

export const applyFarmer = (input: ApplyFarmerInput) =>
  api<FarmerProfile>('/farmers/apply', {
    method: 'POST',
    body: input,
  });

export const getFarmer = (id: number) =>
  api<FarmerProfile>(`/farmers/${id}`);

export const verifyFarmer = (id: number, isApproved: boolean) =>
  api<FarmerProfile>(`/farmers/${id}/verify`, {
    method: 'PATCH',
    body: { isApproved },
  });

// Mengambil seluruh data peternak untuk admin.
export const getAllFarmers = (
  status?: FarmerProfile['status']
) => {
  const query = status ? `?status=${status}` : '';

  return api<FarmerProfile[]>(`/farmers/admin/applications${query}`);
};