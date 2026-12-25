import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from 'react';

import AuthLayout, { Field } from '../components/auth/AuthLayout';
import { authStyles } from '../components/auth/authStyles';
import {
  applyFarmer,
  getMe,
  getMyFarmerProfile,
  type FarmerProfile,
  type User,
} from '../services/auth';

type Props = {
  user: User;
  onUserChange: (user: User) => void;
  onLogout: () => void;
};

export default function DaftarMitraPage({ user, onUserChange, onLogout }: Props) {
  // undefined = sedang dimuat, null = belum pernah mengajukan
  const [profile, setProfile] = useState<FarmerProfile | null | undefined>(undefined);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    storeName: '',
    description: '',
    ktpNumber: '',
    nibNumber: '',
  });

  const set = (field: keyof typeof form) => (e: ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const refresh = useCallback(async () => {
    try {
      const result = await getMyFarmerProfile();

      // Setelah disetujui admin, role user di BE berubah menjadi farmer.
      if (result?.status === 'verified') {
        onUserChange(await getMe());
      }

      setProfile(result);
      setError('');
    } catch (err) {
      setError((err as Error).message);
    }
  }, [onUserChange]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void refresh();
  }, [refresh]);

  const handleApply = async (e: FormEvent) => {
    e.preventDefault();

    if (!form.storeName.trim()) {
      setError('Nama kandang wajib diisi.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      setProfile(
        await applyFarmer({
          storeName: form.storeName.trim(),
          description: form.description.trim() || undefined,
          ktpNumber: form.ktpNumber.trim() || undefined,
          nibNumber: form.nibNumber.trim() || undefined,
        })
      );
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <p style={{ fontSize: 13, color: '#777' }}>Masuk sebagai {user.email}</p>

      {profile === undefined && !error && <p>Memuat status pengajuan...</p>}

      {profile === null && (
        <form onSubmit={handleApply}>
          <h1 className="text-2xl font-bold">Ajukan Jadi Peternak</h1>
          <p style={{ color: '#777' }}>Langkah 2 dari 2: lengkapi data kandang.</p>

          <Field label="Nama Kandang / Toko" required value={form.storeName} onChange={set('storeName')} />
          <Field label="Deskripsi (opsional)" value={form.description} onChange={set('description')} />
          <Field label="Nomor KTP (opsional)" inputMode="numeric" value={form.ktpNumber} onChange={set('ktpNumber')} />
          <Field label="Nomor NIB (opsional)" value={form.nibNumber} onChange={set('nibNumber')} />

          <button type="submit" disabled={loading} style={authStyles.primary}>
            {loading ? 'Mengirim...' : 'Kirim Pengajuan'}
          </button>
        </form>
      )}

      {profile?.status === 'pending' && (
        <div>
          <h1 className="text-2xl font-bold">Menunggu Verifikasi</h1>
          <p>Pengajuan <b>{profile.storeName}</b> sedang diperiksa admin.</p>
          <p className="my-4 rounded-lg bg-amber-50 p-4 text-amber-900">
            Nomor pengajuan: <b className="text-xl">{profile.id}</b>
            <br />
            <span className="text-sm">Sampaikan nomor ini kepada admin untuk diverifikasi.</span>
          </p>
          <button type="button" style={authStyles.primary} onClick={() => void refresh()}>
            Cek Status
          </button>
        </div>
      )}

      {profile?.status === 'rejected' && (
        <div>
          <h1 className="text-2xl font-bold">Pengajuan Ditolak</h1>
          <p>
            Pengajuan <b>{profile.storeName}</b> (nomor {profile.id}) ditolak admin.
            Silakan hubungi admin QURBANKAN.
          </p>
        </div>
      )}

      {error && <p role="alert" style={{ color: 'red', fontSize: 13 }}>{error}</p>}

      <p style={{ textAlign: 'center', marginTop: 18 }}>
        <button type="button" style={authStyles.link} onClick={onLogout}>Keluar</button>
      </p>
    </AuthLayout>
  );
}