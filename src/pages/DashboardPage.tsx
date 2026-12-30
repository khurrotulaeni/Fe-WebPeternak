import { useEffect, useState } from 'react';

import {
  ShoppingCart,
  Truck,
  CreditCard,
  Activity,
  Store,
  Beef,
  MessageSquareWarning,
  ArrowUpRight,
  Clock,
  CheckCircle,
  CalendarDays,
} from 'lucide-react';

import { getAdminOrders, type AdminOrder } from '../services/orders';
import { getAdminFarmers } from '../services/farmers';


type AdminPage =
  | 'pesanan'
  | 'pengiriman'
  | 'pembayaran'
  | 'scan'
  | 'peternak'
  | 'hewan'
  | 'pengaduan';

type DashboardPageProps = {
  onNavigate: (page: AdminPage) => void;
};

const formatPrice = (value?: number | string) => {
  if (value === undefined || value === null || value === '') {
    return '-';
  }

  const numberValue = Number(value);

  if (Number.isNaN(numberValue)) return String(value);

  return `Rp${numberValue.toLocaleString('id-ID')}`;
};

const statusLabels: Record<string, string> = {
  pending: 'Menunggu Pembayaran',
  paid: 'Dibayar',
  processing: 'Diproses',
  shipped: 'Dikirim',
  completed: 'Selesai',
  cancelled: 'Dibatalkan',
  expired: 'Kedaluwarsa',
};

const statusStyles: Record<string, string> = {
  pending: 'bg-amber-50 text-amber-700',
  paid: 'bg-emerald-50 text-emerald-700',
  processing: 'bg-blue-50 text-blue-700',
  shipped: 'bg-indigo-50 text-indigo-700',
  completed: 'bg-green-50 text-green-700',
  cancelled: 'bg-red-50 text-red-700',
  expired: 'bg-slate-100 text-slate-600',
};

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

export default function DashboardPage({
  onNavigate,
}: DashboardPageProps) {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [farmerCount, setFarmerCount] = useState<number | null>(null);
  const [farmerLoading, setFarmerLoading] = useState(true);

  useEffect(() => {
    let active = true;

    getAdminOrders()
      .then((result) => {
        if (active) {
          setOrders(Array.isArray(result) ? result : []);
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : 'Gagal mengambil data dashboard.'
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const menunggu = orders.filter(
    (order) => order.status === 'pending'
  ).length;

  const dibayar = orders.filter(
    (order) => order.status === 'paid'
  ).length;

  const dikirim = orders.filter(
    (order) => order.status === 'shipped'
  ).length;

  // Mengambil jumlah peternak yang sudah diverifikasi
useEffect(() => {
  let active = true;

  getAdminFarmers()
    .then((result) => {
      if (active) {
        setFarmerCount(Array.isArray(result) ? result.length : 0);
      }
    })
    .catch((err: unknown) => {
      if (active) {
        setError(
          err instanceof Error
            ? err.message
            : 'Gagal mengambil data peternak.'
        );
      }
    })
    .finally(() => {
      if (active) setFarmerLoading(false);
    });

  return () => {
    active = false;
  };
}, []);

  const statistics = [
    {
      title: 'Pesanan',
      description: 'Seluruh transaksi masuk',
      value: loading ? '...' : orders.length.toLocaleString('id-ID'),
      detail: `${menunggu} menunggu pembayaran`,
      icon: ShoppingCart,
      iconColor: 'text-blue-600',
      iconBg: 'bg-blue-50',
      page: 'pesanan' as const,
    },
    {
      title: 'Pengiriman',
      description: 'Pesanan dalam pengiriman',
      value: loading ? '...' : dikirim.toLocaleString('id-ID'),
      detail: 'Pesanan berstatus dikirim',
      icon: Truck,
      iconColor: 'text-indigo-600',
      iconBg: 'bg-indigo-50',
      page: 'pengiriman' as const,
    },
    {
      title: 'Pembayaran',
      description: 'Transaksi berhasil dibayar',
      value: loading ? '...' : dibayar.toLocaleString('id-ID'),
      detail: 'Pembayaran terkonfirmasi',
      icon: CreditCard,
      iconColor: 'text-emerald-600',
      iconBg: 'bg-emerald-50',
      page: 'pembayaran' as const,
    },
    {
      title: 'Scan Kesehatan',
      description: 'Pemantauan kondisi hewan',
      value: '—',
      detail: 'Data pemeriksaan kesehatan',
      icon: Activity,
      iconColor: 'text-orange-600',
      iconBg: 'bg-orange-50',
      page: 'scan' as const,
    },
    {
      title: 'Peternak',
      description: 'Data mitra peternak',
      value: farmerLoading
      ? '...'
      : farmerCount?.toLocaleString('id-ID') ?? '—',
      detail: 'Informasi peternak terdaftar',
      icon: Store,
      iconColor: 'text-teal-600',
      iconBg: 'bg-teal-50',
      page: 'peternak' as const,
    },
    {
      title: 'Hewan Ternak',
      description: 'Inventaris hewan marketplace',
      value: '—',
      detail: 'Data hewan yang terdaftar',
      icon: Beef,
      iconColor: 'text-amber-600',
      iconBg: 'bg-amber-50',
      page: 'hewan' as const,
    },
    {
      title: 'Pengaduan',
      description: 'Laporan dari pengguna',
      value: '—',
      detail: 'Pemantauan laporan pengguna',
      icon: MessageSquareWarning,
      iconColor: 'text-rose-600',
      iconBg: 'bg-rose-50',
      page: 'pengaduan' as const,
    },
  ];

  const latestOrders = [...orders]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    )
    .slice(0, 5);

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Dashboard
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Pantau seluruh aktivitas pengelolaan marketplace QURBANKAN.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500">
          <CalendarDays size={15} />
          Ringkasan aktivitas Admin
        </div>
      </div>

      {/* ERROR */}
      {error && (
        <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">
          Gagal memuat data pesanan: {error}
        </div>
      )}

      {/* MENU RINGKASAN */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-base font-bold text-slate-800">
              Ringkasan Pengelolaan
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Pilih menu untuk melihat dan mengelola data lebih lanjut.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {statistics.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.title}
                type="button"
                onClick={() => onNavigate(item.page)}
                className="group text-left bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:border-emerald-300 hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className={`p-3 rounded-xl ${item.iconBg}`}>
                    <Icon size={21} className={item.iconColor} />
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="text-slate-300 group-hover:text-emerald-600 transition-colors"
                  />
                </div>

                <div className="mt-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-slate-800">
                      {item.title}
                    </h3>

                    <span className="text-2xl font-bold text-slate-900">
                      {item.value}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 mt-1">
                    {item.description}
                  </p>

                  <div className="border-t border-slate-100 mt-3 pt-3">
                    <p className="text-xs text-slate-500">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* RINGKASAN STATUS PESANAN */}
      <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-base font-bold text-slate-800">
              Status Pesanan
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Gambaran kondisi transaksi marketplace.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('pesanan')}
            className="text-xs font-semibold text-emerald-700 hover:text-emerald-800"
          >
            Lihat semua
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            {
              title: 'Menunggu Pembayaran',
              value: orders.filter((o) => o.status === 'pending').length,
              icon: Clock,
              color: 'text-amber-600',
              bg: 'bg-amber-50',
            },
            {
              title: 'Dibayar',
              value: dibayar,
              icon: CreditCard,
              color: 'text-emerald-600',
              bg: 'bg-emerald-50',
            },
            {
              title: 'Diproses',
              value: orders.filter((o) => o.status === 'processing').length,
              icon: Activity,
              color: 'text-blue-600',
              bg: 'bg-blue-50',
            },
            {
              title: 'Selesai',
              value: orders.filter((o) => o.status === 'completed').length,
              icon: CheckCircle,
              color: 'text-green-600',
              bg: 'bg-green-50',
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex items-center gap-3 rounded-lg bg-slate-50 p-3"
              >
                <div className={`p-2 rounded-lg ${item.bg}`}>
                  <Icon size={18} className={item.color} />
                </div>

                <div>
                  <p className="text-lg font-bold text-slate-900">
                    {loading ? '...' : item.value}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {item.title}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* PESANAN TERBARU */}
      <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 flex items-center justify-between gap-3 border-b border-slate-100">
          <div>
            <h2 className="text-base font-bold text-slate-800">
              Pesanan Terbaru
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Lima transaksi terakhir di marketplace.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('pesanan')}
            className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 whitespace-nowrap"
          >
            Lihat semua →
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-5 py-3 font-medium">ID Pesanan</th>
                <th className="px-5 py-3 font-medium">Pembeli</th>
                <th className="px-5 py-3 font-medium">Hewan</th>
                <th className="px-5 py-3 font-medium">Tanggal</th>
                <th className="px-5 py-3 font-medium">Total</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-slate-500">
                    Memuat data pesanan...
                  </td>
                </tr>
              ) : latestOrders.length > 0 ? (
                latestOrders.map((order) => {
                  const animalNames = order.items
                    ?.map((item) => item.livestock?.title)
                    .filter(Boolean)
                    .join(', ');

                  return (
                    <tr
                      key={order.id}
                      className="hover:bg-slate-50 transition-colors"
                    >
                      <td className="px-5 py-3.5 font-medium text-slate-700 whitespace-nowrap">
                        {order.orderNumber || order.id}
                      </td>

                      <td className="px-5 py-3.5 text-slate-700">
                        {order.buyer?.name || '-'}
                      </td>

                      <td className="px-5 py-3.5 text-slate-700">
                        {animalNames || '-'}
                      </td>

                      <td className="px-5 py-3.5 text-slate-500 whitespace-nowrap">
                        {formatDate(order.createdAt)}
                      </td>

                      <td className="px-5 py-3.5 font-medium text-slate-700 whitespace-nowrap">
                        {formatPrice(order.totalAmount)}
                      </td>

                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            statusStyles[order.status] ||
                            'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {statusLabels[order.status] || order.status}
                        </span>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center">
                    <ShoppingCart
                      size={28}
                      className="mx-auto text-slate-300 mb-2"
                    />
                    <p className="text-sm font-medium text-slate-500">
                      Belum ada pesanan
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      Pesanan akan muncul setelah ada transaksi.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

    </div>
  );
}