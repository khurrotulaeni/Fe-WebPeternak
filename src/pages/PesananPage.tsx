
import { useCallback, useEffect, useState } from 'react';
import {
  Package,
  Truck,
  Check,
  Search,
  ChevronLeft,
  ChevronRight,
  Eye,
  RefreshCw,
} from 'lucide-react';

import PesananDetail, {
  type PesananDetailData,
} from '../crud/pesanan/PesananDetail';

import {
  getAdminOrders,
  type AdminOrder,
  type OrderStatus,
} from '../services/orders';

const filters = [
  { label: 'Semua', value: 'all' },
  { label: 'Baru', value: 'pending' },
  { label: 'Dibayar', value: 'paid' },
  { label: 'Diproses', value: 'processing' },
  { label: 'Dikirim', value: 'shipped' },
  { label: 'Selesai', value: 'completed' },
  { label: 'Dibatalkan', value: 'cancelled' },
  { label: 'Kedaluwarsa', value: 'expired' },
];

const statusLabels: Record<OrderStatus, string> = {
  pending: 'Baru',
  paid: 'Dibayar',
  processing: 'Diproses',
  shipped: 'Dikirim',
  completed: 'Selesai',
  cancelled: 'Dibatalkan',
  expired: 'Kedaluwarsa',
};

const getStatusStyle = (status: OrderStatus) => {
  switch (status) {
    case 'pending':
      return 'bg-orange-100 text-orange-700';
    case 'paid':
      return 'bg-emerald-100 text-emerald-700';
    case 'processing':
      return 'bg-blue-100 text-blue-700';
    case 'shipped':
      return 'bg-indigo-100 text-indigo-700';
    case 'completed':
      return 'bg-green-100 text-green-700';
    default:
      return 'bg-red-100 text-red-700';
  }
};

const formatRupiah = (value: number | string) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);

const mapOrder = (order: AdminOrder): PesananDetailData => {
  const animals = order.items
    ?.map((item) => item.livestock?.title)
    .filter(Boolean);

  const farmers = order.items
    ?.map((item) => item.livestock?.seller?.storeName)
    .filter(Boolean);

  return {
    id: order.orderNumber,
    buyer: order.buyer?.name ?? 'Tidak diketahui',
    animal: animals?.join(', ') || 'Tidak ada data hewan',
    farmer: [...new Set(farmers)].join(', ') || 'Tidak diketahui',
    total: formatRupiah(order.totalAmount),
    payment: 'Belum tersedia',
    status: statusLabels[order.status] ?? order.status,
  };
};

export default function PesananPage() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [detailData, setDetailData] =
    useState<PesananDetailData | null>(null);

  const pageSize = 6;

  const loadOrders = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      const result = await getAdminOrders();
      setOrders(Array.isArray(result) ? result : []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Gagal mengambil data pesanan.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
  const controller = new AbortController();

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError('');

      const result = await getAdminOrders();

      if (!controller.signal.aborted) {
        setOrders(Array.isArray(result) ? result : []);
      }
    } catch (err) {
      if (!controller.signal.aborted) {
        setError(
          err instanceof Error
            ? err.message
            : 'Gagal mengambil data pesanan.'
        );
      }
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  };

  void fetchOrders();

  return () => {
    controller.abort();
  };
}, []);

  const filteredOrders = orders.filter((order) => {
    const matchesFilter =
      activeFilter === 'all' || order.status === activeFilter;

    const keyword = search.toLowerCase();

    const detail = mapOrder(order);

    const matchesSearch =
      order.orderNumber.toLowerCase().includes(keyword) ||
      detail.buyer.toLowerCase().includes(keyword) ||
      detail.animal.toLowerCase().includes(keyword) ||
      detail.farmer.toLowerCase().includes(keyword);

    return matchesFilter && matchesSearch;
  });

  const totalPages = Math.max(
    1,
    Math.ceil(filteredOrders.length / pageSize)
  );

  const displayedOrders = filteredOrders.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const summary = [
    {
      title: 'Baru',
      value: orders.filter((o) => o.status === 'pending').length,
      icon: Package,
    },
    {
      title: 'Diproses',
      value: orders.filter((o) => o.status === 'processing').length,
      icon: Package,
    },
    {
      title: 'Dikirim',
      value: orders.filter((o) => o.status === 'shipped').length,
      icon: Truck,
    },
    {
      title: 'Selesai',
      value: orders.filter((o) => o.status === 'completed').length,
      icon: Check,
    },
  ];

  return (
    <div className="space-y-5">
      {/* HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900">
            Pemantauan Pesanan
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Pantau seluruh pesanan dan status pembayarannya.
          </p>
        </div>

        <button
          onClick={() => void loadOrders()}
          disabled={loading}
          className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        >
          <RefreshCw size={14} />
          Muat Ulang
        </button>
      </div>

      {/* RINGKASAN */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {summary.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-sm"
            >
              <div className="rounded-xl bg-green-100 p-3 text-green-800">
                <Icon size={20} />
              </div>

              <div>
                <p className="text-xs text-slate-500">
                  {item.title}
                </p>
                <h2 className="text-xl font-bold text-slate-900">
                  {item.value}
                </h2>
              </div>
            </div>
          );
        })}
      </div>

      {/* DAFTAR PESANAN */}
      <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm">
        <h2 className="mb-3 text-sm font-bold text-slate-900">
          Daftar Pesanan
        </h2>

        {/* FILTER */}
        <div className="mb-4 flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => {
                setActiveFilter(filter.value);
                setCurrentPage(1);
              }}
              className={`rounded-full border px-3 py-1.5 text-xs transition ${
                activeFilter === filter.value
                  ? 'border-green-800 bg-green-800 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-green-50'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* PENCARIAN */}
        <div className="mb-4">
          <label className="mb-2 block text-xs font-medium text-slate-700">
            Cari
          </label>

          <div className="relative w-full max-w-xs">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Ketik kata kunci"
              className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-xs outline-none focus:border-green-700"
            />
          </div>
        </div>

        {/* ERROR */}
        {error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700">
            {error}
            <button
              onClick={() => void loadOrders()}
              className="ml-2 font-semibold underline"
            >
              Coba lagi
            </button>
          </div>
        )}

        {/* TABEL */}
        <div className="overflow-x-auto">
          <table className="w-full whitespace-nowrap text-left text-xs">
            <thead className="bg-[#F0EDFC] text-slate-700">
              <tr>
                <th className="rounded-l-lg px-3 py-3 font-semibold">
                  NO. PESANAN
                </th>
                <th className="px-3 py-3 font-semibold">PEMBELI</th>
                <th className="px-3 py-3 font-semibold">HEWAN</th>
                <th className="px-3 py-3 font-semibold">PETERNAK</th>
                <th className="px-3 py-3 font-semibold">TOTAL</th>
                <th className="px-3 py-3 font-semibold">PEMBAYARAN</th>
                <th className="px-3 py-3 font-semibold">STATUS</th>
                <th className="rounded-r-lg px-3 py-3 text-center font-semibold">
                  AKSI
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-400">
                    Mengambil data pesanan...
                  </td>
                </tr>
              ) : (
                displayedOrders.map((order) => {
                  const data = mapOrder(order);

                  return (
                    <tr
                      key={order.id}
                      className="hover:bg-slate-50"
                    >
                      <td className="px-3 py-4 font-medium text-slate-800">
                        #{order.orderNumber}
                      </td>
                      <td className="px-3 py-4">{data.buyer}</td>
                      <td className="px-3 py-4">{data.animal}</td>
                      <td className="px-3 py-4">{data.farmer}</td>
                      <td className="px-3 py-4 font-medium">
                        {data.total}
                      </td>
                      <td className="px-3 py-4">
                        <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] text-slate-600">
                          Belum tersedia
                        </span>
                      </td>
                      <td className="px-3 py-4">
                        <span
                          className={`rounded-full px-2 py-1 text-[10px] ${getStatusStyle(order.status)}`}
                        >
                          {statusLabels[order.status] ?? order.status}
                        </span>
                      </td>
                      <td className="px-3 py-4">
                        <div className="flex justify-center">
                          <button
                            onClick={() => setDetailData(data)}
                            title="Detail"
                            className="text-blue-700 hover:text-blue-900"
                          >
                            <Eye size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}

              {!loading && displayedOrders.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="py-8 text-center text-slate-400"
                  >
                    {error
                      ? 'Data pesanan belum dapat dimuat.'
                      : 'Belum ada data pesanan.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div className="mt-4 flex flex-col items-center justify-between gap-3 text-xs text-slate-500 sm:flex-row">
          <p>
            {filteredOrders.length} data • halaman {currentPage} dari{' '}
            {totalPages}
          </p>

          <div className="flex gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() =>
                setCurrentPage((page) => Math.max(1, page - 1))
              }
              className="rounded-full border border-slate-200 p-2 hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronLeft size={15} />
            </button>

            <button
              disabled={currentPage >= totalPages}
              onClick={() =>
                setCurrentPage((page) =>
                  Math.min(totalPages, page + 1)
                )
              }
              className="rounded-full border border-slate-200 p-2 hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* MODAL DETAIL */}
      {detailData && (
        <PesananDetail
          data={detailData}
          onClose={() => setDetailData(null)}
        />
      )}
    </div>
  );
}
