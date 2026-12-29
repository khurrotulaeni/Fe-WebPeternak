const BASE_URL = (import.meta.env.VITE_API_URL ?? 'https://pp1ql7l7-3000.asse.devtunnels.ms/').replace(/\/$/, '');
const TOKEN_KEY = 'qurbankan_token';

export const SESSION_EXPIRED_EVENT = 'qurbankan:session-expired';

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (token: string) => localStorage.setItem(TOKEN_KEY, token);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export async function api<T>(
  path: string,
  options: { method?: string; body?: unknown } = {}
): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = { Accept: 'application/json' };

  if (token) headers.Authorization = `Bearer ${token}`;
  if (options.body !== undefined) headers['Content-Type'] = 'application/json';

  let response: Response;

  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method: options.method ?? 'GET',
      headers,
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
    });
  } catch {
    throw new ApiError('Tidak dapat terhubung ke server. Pastikan backend sudah berjalan.', 0);
  }

  const json = await response.json().catch(() => null);

  if (!response.ok) {
    // 401 saat sudah punya token berarti sesi habis (bukan salah password).
    if (response.status === 401 && token) {
      clearToken();
      window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT));
    }

    // Error validasi NestJS mengirim message berupa array.
    const message = Array.isArray(json?.message)
      ? json.message.join(', ')
      : json?.message ?? 'Terjadi kesalahan pada server.';

    throw new ApiError(message, response.status);
  }

  return json.data as T;
}