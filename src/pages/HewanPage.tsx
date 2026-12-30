
import { useState, useEffect, useCallback } from 'react';

import {
  Beef,
  CheckCircle,
  Clock,
  Search,
  Eye,
  XCircle,
  RefreshCw,
} from 'lucide-react';

import Badge from '../components/ui/Badge';
import HewanDetail from '../crud/hewan/HewanDetail';

import {
  getAllLivestock,
  verifyLivestock,
  type AdminLivestock,
  type LivestockStatus,
} from '../services/livestock';

const formatRupiah = (value: string | number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);
};

const formatUmur = (months?: number | null) => {
  if (months === undefined || months === null) return '-';

  if (months < 12) return `${months} bulan`;

  const tahun = Math.floor(months / 12);
  const sisaBulan = months % 12;

  return sisaBulan > 0
    ? `${tahun} tahun ${sisaBulan} bulan`
    : `${tahun} tahun`;
};

const statusLabel: Record<LivestockStatus, string> = {
  pending_verification: 'Menunggu Verifikasi',
  available: 'Tersedia',
  reserved: 'Dipesan',
  sold: 'Terjual',
  inactive: 'Ditolak / Nonaktif',
};

const getBadgeType = (status: LivestockStatus) => {
  switch (status) {
    case 'available':
      return 'green';

    case 'pending_verification':
      return 'amber';

    case 'reserved':
      return 'blue';

    case 'sold':
    case 'inactive':
      return 'red';

    default:
      return 'gray';
  }
};

const getJenisLabel = (type: string) => {
  return type.charAt(0).toUpperCase() + type.slice(1);
};

export default function HewanPage() {
  const [hewan, setHewan] = useState<AdminLivestock[]>([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('Semua');
  const [detailData, setDetailData] = useState<AdminLivestock | null>(null);

  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState<number | null>(null);
  const [error, setError] = useState('');

  // Mengambil seluruh data hewan dari backend
  const loadHewan = useCallback(async () => {
    try {
      const result = await getAllLivestock();

      setHewan(Array.isArray(result) ? result : []);
      setError('');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Gagal mengambil data hewan ternak.',
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
  let isMounted = true;

  getAllLivestock()
    .then((result) => {
      if (isMounted) {
        setHewan(Array.isArray(result) ? result : []);
        setError('');
      }
    })
    .catch((err) => {
      if (isMounted) {
        setError(
          err instanceof Error
            ? err.message
            : 'Gagal mengambil data hewan ternak.',
        );
      }
    })
    .finally(() => {
      if (isMounted) {
        setLoading(false);
      }
    });

  return () => {
    isMounted = false;
  };
}, []);

  // Refresh data
  const handleRefresh = () => {
    setLoading(true);
    loadHewan();
  };

  // Verifikasi atau tolak hewan
  const handleVerify = async (
    id: number,
    isApproved: boolean,
  ) => {
    let note: string | undefined;

    if (!isApproved) {
      const inputNote = window.prompt(
        'Masukkan alasan penolakan hewan:',
      );

      if (inputNote === null) return;

      note = inputNote.trim();

      if (!note) {
        window.alert('Alasan penolakan harus diisi.');
        return;
      }
    }

    try {
      setProcessingId(id);

      await verifyLivestock(id, {
        isApproved,
        ...(note ? { note } : {}),
      });

      await loadHewan();

      setDetailData(null);

      window.alert(
        isApproved
          ? 'Hewan berhasil diverifikasi.'
          : 'Hewan berhasil ditolak.',
      );
    } catch (err) {
      window.alert(
        err instanceof Error
          ? err.message
          : 'Gagal memproses verifikasi hewan.',
      );
    } finally {
      setProcessingId(null);
    }
  };

  // Filter data berdasarkan pencarian dan kategori
  // Filter data berdasarkan pencarian dan kategori
const filteredHewan = hewan.filter((item) => {
  const keyword = search.toLowerCase();

  const cocokSearch =
    item.title.toLowerCase().includes(keyword) ||
    (item.seller?.storeName ?? '').toLowerCase().includes(keyword) ||
    String(item.id).includes(keyword);

  const jenisFilter = [
    'Sapi',
    'Kambing',
    'Domba',
    'Kerbau',
  ].includes(filter);

  const cocokFilter =
    filter === 'Semua' ||
    (jenisFilter &&
      item.type.toLowerCase() === filter.toLowerCase()) ||
    (filter === 'Terverifikasi' &&
      item.status === 'available') ||
    (filter === 'Menunggu' &&
      item.status === 'pending_verification') ||
    (filter === 'Ditolak' &&
      item.status === 'inactive');

  return cocokSearch && cocokFilter;
});
  // Statistik data hewan
  const totalHewan = hewan.length;

  const totalTersedia = hewan.filter(
    (item) => item.status === 'available',
  ).length;

  const totalMenunggu = hewan.filter(
    (item) => item.status === 'pending_verification',
  ).length;

  const totalDitolak = hewan.filter(
    (item) => item.status === 'inactive',
  ).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Data Hewan Ternak
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Kelola dan verifikasi data hewan ternak dari peternak.
          </p>
        </div>

        <button
          onClick={handleRefresh}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={loading ? 'animate-spin' : ''}
          />
          Refresh Data
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="flex flex-col gap-3 rounded-lg border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-red-700">{error}</p>

          <button
            onClick={handleRefresh}
            className="text-sm font-semibold text-red-700 hover:underline"
          >
            Coba lagi
          </button>
        </div>
      )}

      {/* Statistik */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Total Hewan</p>
              <h3 className="mt-2 text-2xl font-bold text-slate-800">
                {totalHewan}
              </h3>
            </div>

            <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
              <Beef size={22} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Terverifikasi</p>
              <h3 className="mt-2 text-2xl font-bold text-green-600">
                {totalTersedia}
              </h3>
            </div>

            <div className="rounded-lg bg-green-50 p-3 text-green-600">
              <CheckCircle size={22} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Menunggu Verifikasi</p>
              <h3 className="mt-2 text-2xl font-bold text-amber-600">
                {totalMenunggu}
              </h3>
            </div>

            <div className="rounded-lg bg-amber-50 p-3 text-amber-600">
              <Clock size={22} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Ditolak / Nonaktif</p>
              <h3 className="mt-2 text-2xl font-bold text-red-600">
                {totalDitolak}
              </h3>
            </div>

            <div className="rounded-lg bg-red-50 p-3 text-red-600">
              <XCircle size={22} />
            </div>
          </div>
        </div>
      </div>

      {/* Tabel Hewan */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        {/* Search dan Filter */}
        <div className="space-y-4 border-b border-slate-100 p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-semibold text-slate-800">
                Daftar Hewan Ternak
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Data hewan yang terdaftar dalam sistem.
              </p>
            </div>

            <div className="relative w-full lg:max-w-xs">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari nama hewan atau peternak..."
                className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              'Semua',
              'Sapi',
              'Kambing',
              'Domba',
              'Kerbau',
              'Terverifikasi',
              'Menunggu',
              'Ditolak',
            ].map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`rounded-lg px-3 py-2 text-xs font-medium transition ${
                  filter === item
                    ? 'bg-green-700 text-white'
                    : 'border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Isi Tabel */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-16">
            <RefreshCw
              size={28}
              className="animate-spin text-green-700"
            />

            <p className="mt-3 text-sm text-slate-500">
              Memuat data hewan ternak...
            </p>
          </div>
        ) : filteredHewan.length === 0 ? (
          <div className="py-16 text-center">
            <Beef
              size={36}
              className="mx-auto text-slate-300"
            />

            <h3 className="mt-3 font-semibold text-slate-700">
              Data hewan tidak ditemukan
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Belum ada data yang sesuai dengan pencarian atau filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1000px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">ID</th>
                  <th className="px-5 py-4 font-semibold">Nama Hewan</th>
                  <th className="px-5 py-4 font-semibold">Jenis</th>
                  <th className="px-5 py-4 font-semibold">Peternak</th>
                  <th className="px-5 py-4 font-semibold">Umur</th>
                  <th className="px-5 py-4 font-semibold">Bobot</th>
                  <th className="px-5 py-4 font-semibold">Harga</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 text-center font-semibold">
                    Aksi
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredHewan.map((item) => (
                  <tr
                    key={item.id}
                    className="transition hover:bg-slate-50"
                  >
                    <td className="px-5 py-4 font-medium text-slate-600">
                      #{item.id}
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-800">
                        {item.title}
                      </p>

                      {item.breed && (
                        <p className="mt-1 text-xs text-slate-500">
                          {item.breed}
                        </p>
                      )}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {getJenisLabel(item.type)}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {item.seller?.storeName || '-'}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {formatUmur(item.ageMonths)}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {item.weightKg
                        ? `${item.weightKg} kg`
                        : '-'}
                    </td>

                    <td className="px-5 py-4 font-medium text-slate-700">
                      {formatRupiah(item.price)}
                    </td>

                    <td className="px-5 py-4">
                      <Badge type={getBadgeType(item.status)}>
                        {statusLabel[item.status] || item.status}
                      </Badge>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => setDetailData(item)}
                          title="Lihat detail"
                          className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100"
                        >
                          <Eye size={16} />
                        </button>

                        {item.status === 'pending_verification' && (
                          <>
                            <button
                              onClick={() =>
                                handleVerify(item.id, true)
                              }
                              disabled={processingId === item.id}
                              title="Verifikasi hewan"
                              className="rounded-lg border border-green-200 p-2 text-green-600 transition hover:bg-green-50 disabled:opacity-50"
                            >
                              <CheckCircle size={16} />
                            </button>

                            <button
                              onClick={() =>
                                handleVerify(item.id, false)
                              }
                              disabled={processingId === item.id}
                              title="Tolak hewan"
                              className="rounded-lg border border-red-200 p-2 text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                            >
                              <XCircle size={16} />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Footer */}
        {!loading && filteredHewan.length > 0 && (
          <div className="border-t border-slate-100 px-5 py-4">
            <p className="text-xs text-slate-500">
              Menampilkan {filteredHewan.length} dari {totalHewan} data hewan.
            </p>
          </div>
        )}
      </div>

      {/* Modal Detail */}
      {detailData && (
        <HewanDetail
          data={detailData}
          onClose={() => setDetailData(null)}
        />
      )}
    </div>
  );
}
