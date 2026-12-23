
import { useEffect, useState } from 'react';
import {
  Package,
  Truck,
  Check,
  Search,
  ChevronLeft,
  ChevronRight,
  Pencil,
  Eye,
} from 'lucide-react';

import PesananForm from '../crud/pesanan/PesananForm';
import PesananDetail from '../crud/pesanan/PesananDetail';

type Pesanan = {
  id: string;
  buyer: string;
  animal: string;
  farmer: string;
  total: string;
  payment: string;
  status: string;
};

const filters = [
  'Semua',
  'Baru',
  'Diproses',
  'Dikirim',
  'Selesai',
  'Dibatalkan',
];

export default function PesananPage() {
  const [orders, setOrders] = useState<Pesanan[]>(() => {
    const saved = localStorage.getItem('qurbankan_pesanan');
    return saved ? JSON.parse(saved) : [];
  });

  const [activeFilter, setActiveFilter] = useState('Semua');
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const [detailData, setDetailData] = useState<Pesanan | null>(null);
  const [editData, setEditData] = useState<Pesanan | null>(null);

  useEffect(() => {
    localStorage.setItem('qurbankan_pesanan', JSON.stringify(orders));
  }, [orders]);

  const pageSize = 6;

  const filteredOrders = orders.filter((order) => {
    const matchesFilter =
      activeFilter === 'Semua' || order.status === activeFilter;

    const keyword = search.toLowerCase();

    const matchesSearch =
      order.id.toLowerCase().includes(keyword) ||
      order.buyer.toLowerCase().includes(keyword) ||
      order.animal.toLowerCase().includes(keyword) ||
      order.farmer.toLowerCase().includes(keyword);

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
      value: orders.filter((order) => order.status === 'Baru').length,
      icon: Package,
    },
    {
      title: 'Diproses',
      value: orders.filter((order) => order.status === 'Diproses').length,
      icon: Package,
    },
    {
      title: 'Dikirim',
      value: orders.filter((order) => order.status === 'Dikirim').length,
      icon: Truck,
    },
    {
      title: 'Selesai',
      value: orders.filter((order) => order.status === 'Selesai').length,
      icon: Check,
    },
  ];

  const handleUpdate = (data: { status: string; payment: string }) => {
    if (!editData) return;

    setOrders((prev) =>
      prev.map((order) =>
        order.id === editData.id
          ? { ...order, ...data }
          : order
      )
    );

    setEditData(null);
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Baru':
        return 'bg-orange-100 text-orange-700';
      case 'Diproses':
        return 'bg-blue-100 text-blue-700';
      case 'Dikirim':
        return 'bg-indigo-100 text-indigo-700';
      case 'Selesai':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-red-100 text-red-700';
    }
  };

  const getPaymentStyle = (payment: string) => {
    switch (payment) {
      case 'Lunas':
        return 'bg-green-100 text-green-700';
      case 'Menunggu':
        return 'bg-orange-100 text-orange-700';
      default:
        return 'bg-red-100 text-red-700';
    }
  };

  return (
    <div className="space-y-5">
      {/* HEADER */}
      <div>
        <h1 className="text-xl font-bold text-slate-900">
          Pemantauan Pesanan
        </h1>
        <p className="mt-1 text-xs text-slate-500">
          Pantau seluruh pesanan dan status pembayarannya.
        </p>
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
                <p className="text-xs text-slate-500">{item.title}</p>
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
              key={filter}
              onClick={() => {
                setActiveFilter(filter);
                setCurrentPage(1);
              }}
              className={`rounded-full border px-3 py-1.5 text-xs transition ${
                activeFilter === filter
                  ? 'border-green-800 bg-green-800 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-green-50'
              }`}
            >
              {filter}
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
              {displayedOrders.map((order) => (
                <tr key={order.id} className="hover:bg-slate-50">
                  <td className="px-3 py-4 font-medium text-slate-800">
                    #{order.id}
                  </td>
                  <td className="px-3 py-4">{order.buyer}</td>
                  <td className="px-3 py-4">{order.animal}</td>
                  <td className="px-3 py-4">{order.farmer}</td>
                  <td className="px-3 py-4 font-medium">{order.total}</td>

                  <td className="px-3 py-4">
                    <span
                      className={`rounded-full px-2 py-1 text-[10px] ${getPaymentStyle(order.payment)}`}
                    >
                      {order.payment}
                    </span>
                  </td>

                  <td className="px-3 py-4">
                    <span
                      className={`rounded-full px-2 py-1 text-[10px] ${getStatusStyle(order.status)}`}
                    >
                      {order.status}
                    </span>
                  </td>

                  <td className="px-3 py-4">
                    <div className="flex items-center justify-center gap-3">
                      <button
                        onClick={() => setDetailData(order)}
                        title="Detail"
                        className="text-blue-700 hover:text-blue-900"
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        onClick={() => setEditData(order)}
                        title="Ubah status"
                        className="text-green-800 hover:text-green-950"
                      >
                        <Pencil size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {displayedOrders.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="py-8 text-center text-slate-400"
                  >
                    Belum ada data pesanan.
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
              onClick={() => setCurrentPage((page) => page - 1)}
              className="rounded-full border border-slate-200 p-2 hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronLeft size={15} />
            </button>

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((page) => page + 1)}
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

      {/* MODAL EDIT */}
      {editData && (
        <PesananForm
          initialData={{
            status: editData.status,
            payment: editData.payment,
          }}
          onSubmit={handleUpdate}
          onClose={() => setEditData(null)}
        />
      )}
    </div>
  );
}
