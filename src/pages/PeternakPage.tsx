import { useState, type FormEvent } from 'react';
import { Search } from 'lucide-react';

import { getFarmer, verifyFarmer, type FarmerProfile } from '../services/auth';

const statusLabel = {
  pending: { text: 'Menunggu', className: 'bg-amber-100 text-amber-700' },
  verified: { text: 'Terverifikasi', className: 'bg-green-100 text-green-700' },
  rejected: { text: 'Ditolak', className: 'bg-red-100 text-red-700' },
};

export default function PeternakPage() {
  const [number, setNumber] = useState('');
  const [farmer, setFarmer] = useState<FarmerProfile | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const run = async (action: () => Promise<void>) => {
    setError('');
    setLoading(true);

    try {
      await action();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    setFarmer(null);
    void run(async () => setFarmer(await getFarmer(Number(number))));
  };

  const handleVerify = (isApproved: boolean) => {
    if (!farmer) return;

    const action = isApproved ? 'menyetujui' : 'menolak';
    if (!window.confirm(`Yakin ${action} pengajuan ${farmer.storeName}?`)) return;

    void run(async () => {
      await verifyFarmer(farmer.id, isApproved);
      setFarmer(await getFarmer(farmer.id));
    });
  };

  const rows: [string, string | null | undefined][] = farmer
    ? [
        ['Nomor Pengajuan', String(farmer.id)],
        ['Nama Kandang', farmer.storeName],
        ['Pemilik', farmer.user?.name],
        ['Email', farmer.user?.email],
        ['Telepon', farmer.user?.phone],
        ['Deskripsi', farmer.description],
        ['Nomor KTP', farmer.ktpNumber],
        ['Nomor NIB', farmer.nibNumber],
        ['Diajukan', new Date(farmer.createdAt).toLocaleDateString('id-ID', { dateStyle: 'long' })],
      ]
    : [];

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Verifikasi Peternak</h1>
        <p className="mt-1 text-sm text-slate-500">
          Masukkan nomor pengajuan yang diberikan calon peternak.
        </p>
      </div>

      <form onSubmit={handleSearch} className="flex max-w-md gap-2">
        <input
          type="number"
          min={1}
          required
          aria-label="Nomor pengajuan"
          placeholder="Nomor pengajuan"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#145331]"
        />
        <button
          type="submit"
          disabled={loading}
          className="flex items-center gap-2 rounded-lg bg-[#145331] px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
        >
          <Search size={15} /> Cari
        </button>
      </form>

      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}

      {farmer && (
        <div className="max-w-lg rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusLabel[farmer.status].className}`}>
            {statusLabel[farmer.status].text}
          </span>

          <dl className="mt-4 space-y-2 text-sm">
            {rows.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4">
                <dt className="text-slate-500">{label}</dt>
                <dd className="text-right font-medium">{value || '-'}</dd>
              </div>
            ))}
          </dl>

          {farmer.status === 'pending' && (
            <div className="mt-5 flex justify-end gap-2">
              <button
                onClick={() => handleVerify(false)}
                disabled={loading}
                className="rounded-lg border border-red-300 px-4 py-2 text-sm text-red-600"
              >
                Tolak
              </button>
              <button
                onClick={() => handleVerify(true)}
                disabled={loading}
                className="rounded-lg bg-[#145331] px-4 py-2 text-sm text-white"
              >
                Setujui
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}