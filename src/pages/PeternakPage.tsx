import { useCallback, useEffect, useMemo, useState } from 'react';

import {
  Search,
  Store,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  RefreshCw,
  X,
  Mail,
  Phone,
  CalendarDays,
} from 'lucide-react';

import {
  getAllFarmers,
  verifyFarmer,
  type FarmerProfile,
} from '../services/auth';

type FarmerFilter = 'all' | 'pending' | 'verified' | 'rejected';

const statusLabel = {
  pending: {
    text: 'Menunggu',
    className: 'bg-amber-100 text-amber-700',
  },
  verified: {
    text: 'Terverifikasi',
    className: 'bg-green-100 text-green-700',
  },
  rejected: {
    text: 'Ditolak',
    className: 'bg-red-100 text-red-700',
  },
};

export default function PeternakPage() {
  const [farmers, setFarmers] = useState<FarmerProfile[]>([]);
  const [selectedFarmer, setSelectedFarmer] =
    useState<FarmerProfile | null>(null);

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FarmerFilter>('all');

  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  // Mengambil seluruh data peternak
  const loadFarmers = useCallback(async () => {
    setError('');
    setLoading(true);

    try {
      const result = await getAllFarmers();

      setFarmers(Array.isArray(result) ? result : []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Gagal mengambil data peternak.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // Mengambil data pertama kali tanpa memanggil loadFarmers
  // secara langsung dari effect.
  useEffect(() => {
    let isMounted = true;

    const fetchFarmers = async () => {
      try {
        const result = await getAllFarmers();

        if (isMounted) {
          setFarmers(Array.isArray(result) ? result : []);
          setError('');
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : 'Gagal mengambil data peternak.'
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    void fetchFarmers();

    return () => {
      isMounted = false;
    };
  }, []);

  // Pencarian dan filter peternak
  const filteredFarmers = useMemo(() => {
    const keyword = search.toLowerCase().trim();

    return farmers.filter((farmer) => {
      const matchesFilter =
        filter === 'all' || farmer.status === filter;

      const matchesSearch =
        String(farmer.id).includes(keyword) ||
        (farmer.storeName || '').toLowerCase().includes(keyword) ||
        (farmer.user?.name || '').toLowerCase().includes(keyword) ||
        (farmer.user?.email || '').toLowerCase().includes(keyword);

      return matchesFilter && matchesSearch;
    });
  }, [farmers, search, filter]);

  // Statistik peternak
  const counts = {
    all: farmers.length,
    pending: farmers.filter((item) => item.status === 'pending').length,
    verified: farmers.filter((item) => item.status === 'verified').length,
    rejected: farmers.filter((item) => item.status === 'rejected').length,
  };

  // Verifikasi peternak
  const handleVerify = async (isApproved: boolean) => {
    if (!selectedFarmer) return;

    const action = isApproved ? 'menyetujui' : 'menolak';

    if (
      !window.confirm(
        `Yakin ingin ${action} pengajuan ${selectedFarmer.storeName}?`
      )
    ) {
      return;
    }

    setProcessing(true);
    setError('');

    try {
      await verifyFarmer(selectedFarmer.id, isApproved);

      await loadFarmers();

      setSelectedFarmer(null);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Gagal memperbarui status peternak.'
      );
    } finally {
      setProcessing(false);
    }
  };

  // Format tanggal
  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });

  return (
    <div className="space-y-5">

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Data Peternak
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Kelola dan verifikasi seluruh mitra peternak QURBANKAN.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void loadFarmers()}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-60"
        >
          <RefreshCw size={15} />
          Refresh
        </button>
      </div>

      {/* STATISTIK */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          {
            title: 'Total Peternak',
            value: counts.all,
            icon: Store,
            color: 'bg-emerald-50 text-emerald-600',
          },
          {
            title: 'Menunggu',
            value: counts.pending,
            icon: Clock,
            color: 'bg-amber-50 text-amber-600',
          },
          {
            title: 'Terverifikasi',
            value: counts.verified,
            icon: CheckCircle,
            color: 'bg-green-50 text-green-600',
          },
          {
            title: 'Ditolak',
            value: counts.rejected,
            icon: XCircle,
            color: 'bg-red-50 text-red-600',
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500">
                    {item.title}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-slate-800">
                    {loading ? '...' : item.value}
                  </h2>
                </div>

                <div className={`rounded-xl p-3 ${item.color}`}>
                  <Icon size={20} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* DAFTAR PETERNAK */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

        <div className="border-b border-slate-100 p-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-bold text-slate-800">
                Daftar Peternak
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Seluruh data pengajuan dan mitra peternak.
              </p>
            </div>

            <div className="relative w-full lg:max-w-xs">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                placeholder="Cari nama, kandang, atau ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm outline-none focus:border-[#145331]"
              />
            </div>
          </div>

          {/* FILTER */}
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              { value: 'all', label: 'Semua' },
              { value: 'pending', label: 'Menunggu' },
              { value: 'verified', label: 'Terverifikasi' },
              { value: 'rejected', label: 'Ditolak' },
            ].map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => setFilter(item.value as FarmerFilter)}
                className={`rounded-lg px-3 py-2 text-xs font-medium transition ${
                  filter === item.value
                    ? 'bg-[#145331] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {item.label} ({counts[item.value as FarmerFilter]})
              </button>
            ))}
          </div>
        </div>

        {/* ERROR */}
        {error && (
          <div className="mx-4 mt-4 rounded-lg border border-red-100 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* TABLE */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs text-slate-500">
              <tr>
                <th className="px-5 py-3 font-medium">ID</th>
                <th className="px-5 py-3 font-medium">Nama Kandang</th>
                <th className="px-5 py-3 font-medium">Pemilik</th>
                <th className="px-5 py-3 font-medium">Email</th>
                <th className="px-5 py-3 font-medium">Tanggal Pengajuan</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 text-center font-medium">Aksi</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-12 text-center text-slate-500"
                  >
                    Memuat data peternak...
                  </td>
                </tr>
              ) : filteredFarmers.length > 0 ? (
                filteredFarmers.map((farmer) => (
                  <tr
                    key={farmer.id}
                    className="transition hover:bg-slate-50"
                  >
                    <td className="px-5 py-4 font-medium text-slate-700">
                      #{farmer.id}
                    </td>

                    <td className="px-5 py-4 font-medium text-slate-800">
                      {farmer.storeName || '-'}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {farmer.user?.name || '-'}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {farmer.user?.email || '-'}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-slate-500">
                      {formatDate(farmer.createdAt)}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          statusLabel[farmer.status].className
                        }`}
                      >
                        {statusLabel[farmer.status].text}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-center">
                      <button
                        type="button"
                        onClick={() => setSelectedFarmer(farmer)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:border-emerald-300 hover:text-emerald-700"
                      >
                        <Eye size={14} />
                        Detail
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-5 py-12 text-center">
                    <Store
                      size={30}
                      className="mx-auto mb-2 text-slate-300"
                    />
                    <p className="text-sm font-medium text-slate-500">
                      Data peternak tidak ditemukan
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Coba gunakan kata kunci atau filter lainnya.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 px-5 py-3">
          <p className="text-xs text-slate-500">
            Menampilkan {filteredFarmers.length} dari {farmers.length} peternak
          </p>
        </div>
      </div>

      {/* MODAL DETAIL */}
      {selectedFarmer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl bg-white shadow-xl">

            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <div>
                <h2 className="font-bold text-slate-800">
                  Detail Peternak
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Informasi lengkap pengajuan peternak.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedFarmer(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500">
                    Nomor Pengajuan
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-slate-800">
                    #{selectedFarmer.id}
                  </h3>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    statusLabel[selectedFarmer.status].className
                  }`}
                >
                  {statusLabel[selectedFarmer.status].text}
                </span>
              </div>

              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Nama Kandang</p>
                <h3 className="mt-1 font-semibold text-slate-800">
                  {selectedFarmer.storeName || '-'}
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  {selectedFarmer.description || 'Tidak ada deskripsi.'}
                </p>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3">
                  <Store size={17} className="text-slate-400" />
                  <div>
                    <p className="text-xs text-slate-500">Pemilik</p>
                    <p className="font-medium text-slate-800">
                      {selectedFarmer.user?.name || '-'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail size={17} className="text-slate-400" />
                  <div>
                    <p className="text-xs text-slate-500">Email</p>
                    <p className="font-medium text-slate-800">
                      {selectedFarmer.user?.email || '-'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone size={17} className="text-slate-400" />
                  <div>
                    <p className="text-xs text-slate-500">Telepon</p>
                    <p className="font-medium text-slate-800">
                      {selectedFarmer.user?.phone || '-'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <CalendarDays size={17} className="text-slate-400" />
                  <div>
                    <p className="text-xs text-slate-500">Tanggal Pengajuan</p>
                    <p className="font-medium text-slate-800">
                      {formatDate(selectedFarmer.createdAt)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 text-sm">
                <div>
                  <p className="text-xs text-slate-500">Nomor KTP</p>
                  <p className="mt-1 font-medium text-slate-800">
                    {selectedFarmer.ktpNumber || '-'}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Nomor NIB</p>
                  <p className="mt-1 font-medium text-slate-800">
                    {selectedFarmer.nibNumber || '-'}
                  </p>
                </div>
              </div>

              {selectedFarmer.status === 'pending' && (
                <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => void handleVerify(false)}
                    disabled={processing}
                    className="rounded-lg border border-red-300 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                  >
                    Tolak
                  </button>

                  <button
                    type="button"
                    onClick={() => void handleVerify(true)}
                    disabled={processing}
                    className="rounded-lg bg-[#145331] px-4 py-2 text-sm font-medium text-white hover:bg-[#104326] disabled:opacity-50"
                  >
                    {processing ? 'Memproses...' : 'Setujui'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}