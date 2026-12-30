
import { useEffect, useState } from 'react';
import {
  Wallet,
  ShieldCheck,
  Clock,
  XCircle,
  Search,
  Eye,
} from 'lucide-react';

import PembayaranDetail, {
  type PembayaranData,
} from '../crud/pembayaran/PembayaranDetail';

import {
  getAdminPayments,
  type AdminPayment,
  type PaymentStatus,
} from '../services/payments';

const STATUS_LABEL: Record<PaymentStatus, string> = {
  paid: 'Berhasil',
  pending: 'Menunggu',
  failed: 'Gagal',
  expired: 'Gagal',
  cancelled: 'Gagal',
};

const FILTERS = ['Semua', 'Berhasil', 'Dana Ditahan', 'Menunggu', 'Gagal'];

const formatRupiah = (amount: number) =>
  `Rp${amount.toLocaleString('id-ID')}`;

const getAmount = (amount: string) =>
  Number(amount.replace(/[^\d]/g, '')) || 0;

const toRow = (payment: AdminPayment): PembayaranData => ({
  id: String(payment.transactionId ?? payment.id),
  order: payment.order?.orderNumber ?? String(payment.orderId),
  buyer: payment.order?.buyer?.name ?? '-',
  method: payment.paymentType ?? '-',
  date: new Date(
    payment.paidAt ?? payment.createdAt,
  ).toLocaleDateString('id-ID'),
  amount: formatRupiah(Number(payment.grossAmount) || 0),
  status: STATUS_LABEL[payment.status] ?? 'Gagal',
});

const getStatusStyle = (status: string) => {
  switch (status) {
    case 'Berhasil':
      return 'bg-green-100 text-green-700';
    case 'Dana Ditahan':
      return 'bg-blue-100 text-blue-700';
    case 'Menunggu':
      return 'bg-orange-100 text-orange-700';
    default:
      return 'bg-red-100 text-red-700';
  }
};

export default function PembayaranPage() {
  const [payments, setPayments] = useState<PembayaranData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('Semua');
  const [detailData, setDetailData] =
    useState<PembayaranData | null>(null);

  useEffect(() => {
    let mounted = true;

    const fetchPayments = async () => {
      try {
        setLoading(true);
        setError('');

        const data = await getAdminPayments();

        if (mounted) {
          setPayments(Array.isArray(data) ? data.map(toRow) : []);
        }
      } catch (err) {
        if (mounted) {
          setError(
            err instanceof Error
              ? err.message
              : 'Gagal memuat data pembayaran.',
          );
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    fetchPayments();

    return () => {
      mounted = false;
    };
  }, []);

  const filteredPayments = payments.filter((payment) => {
    const matchesFilter =
      activeFilter === 'Semua' ||
      payment.status === activeFilter;

    const keyword = search.toLowerCase();

    const matchesSearch =
      payment.id.toLowerCase().includes(keyword) ||
      payment.order.toLowerCase().includes(keyword) ||
      payment.buyer.toLowerCase().includes(keyword);

    return matchesFilter && matchesSearch;
  });

  const totalByStatus = (status: string) =>
    payments
      .filter((payment) => payment.status === status)
      .reduce(
        (total, payment) => total + getAmount(payment.amount),
        0,
      );

  const countByStatus = (status: string) =>
    payments.filter((payment) => payment.status === status).length;

  const summary = [
    {
      title: 'Dana Masuk',
      value: formatRupiah(totalByStatus('Berhasil')),
      icon: Wallet,
      color: 'bg-green-100 text-green-700',
    },
    {
      title: 'Dana Ditahan',
      value: formatRupiah(totalByStatus('Dana Ditahan')),
      icon: ShieldCheck,
      color: 'bg-blue-100 text-blue-700',
    },
    {
      title: 'Menunggu',
      value: countByStatus('Menunggu').toString(),
      icon: Clock,
      color: 'bg-orange-100 text-orange-700',
    },
    {
      title: 'Pembayaran Gagal',
      value: countByStatus('Gagal').toString(),
      icon: XCircle,
      color: 'bg-red-100 text-red-700',
    },
  ];

  return (
    <div className="space-y-5">
      {/* HEADER */}
      <div>
        <h1 className="text-xl font-bold text-slate-900">
          Pemantauan Pembayaran
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Pantau transaksi dan pengelolaan dana pelanggan QURBANKAN.
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3">
          <p className="text-xs text-red-700">{error}</p>
        </div>
      )}

      {/* RINGKASAN */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {summary.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="bg-white rounded-xl border border-slate-100 shadow-sm p-4 flex items-center gap-3"
            >
              <div className={`p-3 rounded-xl ${item.color}`}>
                <Icon size={21} />
              </div>

              <div>
                <p className="text-xs text-slate-500">
                  {item.title}
                </p>
                <h2 className="text-lg font-bold text-slate-900 mt-1">
                  {item.value}
                </h2>
              </div>
            </div>
          );
        })}
      </div>

      {/* INFORMASI REKENING BERSAMA */}
      <div className="bg-green-50 border border-green-100 rounded-xl p-4 flex items-start gap-3">
        <ShieldCheck className="text-green-700 mt-1" size={22} />

        <div>
          <h3 className="text-sm font-semibold text-green-900">
            Sistem Rekening Bersama
          </h3>
          <p className="text-xs text-green-800 mt-1">
            Dana pembayaran pelanggan ditahan sementara sampai proses
            verifikasi hewan dan ketentuan transaksi terpenuhi.
          </p>
        </div>
      </div>

      {/* DAFTAR PEMBAYARAN */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-4">
        <div className="mb-4">
          <h2 className="font-bold text-sm text-slate-900">
            Riwayat Pembayaran
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Informasi transaksi pembayaran pelanggan.
          </p>
        </div>

        {/* FILTER */}
        <div className="flex flex-wrap gap-2 mb-4">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-3 py-1.5 rounded-full text-xs border transition ${
                activeFilter === filter
                  ? 'bg-green-800 text-white border-green-800'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-green-50'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* PENCARIAN */}
        <div className="mb-4">
          <label className="block text-xs font-medium text-slate-700 mb-2">
            Cari Pembayaran
          </label>

          <div className="relative w-full max-w-xs">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari transaksi atau pelanggan"
              className="w-full border border-slate-300 rounded-lg pl-9 pr-3 py-2 text-xs outline-none focus:border-green-700"
            />
          </div>
        </div>

        {/* TABEL */}
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left whitespace-nowrap">
            <thead className="bg-[#F0EDFC] text-slate-700">
              <tr>
                <th className="px-3 py-3 font-semibold rounded-l-lg">
                  ID TRANSAKSI
                </th>
                <th className="px-3 py-3 font-semibold">
                  NO. PESANAN
                </th>
                <th className="px-3 py-3 font-semibold">
                  PELANGGAN
                </th>
                <th className="px-3 py-3 font-semibold">METODE</th>
                <th className="px-3 py-3 font-semibold">TANGGAL</th>
                <th className="px-3 py-3 font-semibold">TOTAL</th>
                <th className="px-3 py-3 font-semibold">STATUS</th>
                <th className="px-3 py-3 font-semibold rounded-r-lg">
                  AKSI
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredPayments.map((payment, index) => (
                <tr
                  key={`${payment.id}-${index}`}
                  className="hover:bg-slate-50"
                >
                  <td className="px-3 py-4 font-medium text-slate-800">
                    #{payment.id}
                  </td>
                  <td className="px-3 py-4">#{payment.order}</td>
                  <td className="px-3 py-4">{payment.buyer}</td>
                  <td className="px-3 py-4">{payment.method}</td>
                  <td className="px-3 py-4">{payment.date}</td>
                  <td className="px-3 py-4 font-medium">
                    {payment.amount}
                  </td>
                  <td className="px-3 py-4">
                    <span
                      className={`px-2 py-1 rounded-full text-[10px] ${getStatusStyle(payment.status)}`}
                    >
                      {payment.status}
                    </span>
                  </td>
                  <td className="px-3 py-4">
                    <button
                      onClick={() => setDetailData(payment)}
                      title="Lihat Detail"
                      className="p-2 rounded-lg text-green-700 hover:bg-green-50"
                    >
                      <Eye size={16} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredPayments.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="text-center py-8 text-slate-400"
                  >
                    {loading
                      ? 'Memuat data...'
                      : error
                        ? 'Gagal memuat data pembayaran.'
                        : payments.length === 0
                          ? 'Belum ada data pembayaran.'
                          : 'Data pembayaran tidak ditemukan.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="text-xs text-slate-500 mt-4">
          Menampilkan {filteredPayments.length} data pembayaran.
        </p>
      </div>

      {/* DETAIL PEMBAYARAN */}
      {detailData && (
        <PembayaranDetail
          data={detailData}
          onClose={() => setDetailData(null)}
        />
      )}
    </div>
  );
}
