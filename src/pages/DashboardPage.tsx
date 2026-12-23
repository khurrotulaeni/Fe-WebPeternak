
import { useState } from 'react';

import {
  Store,
  Beef,
  ShoppingCart,
  Clock,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  ClipboardList,
} from 'lucide-react';

type DashboardOrder = {
  id: string;
  buyer: string;
  animal: string;
  total?: number | string;
  harga?: number | string;
  status: string;
};

type DashboardRecord = Record<string, unknown>;

const getStorageData = (key: string): DashboardRecord[] => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const formatPrice = (value?: number | string) => {
  if (value === undefined || value === null || value === '') {
    return '-';
  }

  if (typeof value === 'string' && value.startsWith('Rp')) {
    return value;
  }

  const numberValue = Number(value);

  if (Number.isNaN(numberValue)) return String(value);

  return `Rp${numberValue.toLocaleString('id-ID')}`;
};

export default function DashboardPage() {
  const [peternak] = useState(() =>
    getStorageData('qurbankan_peternak')
  );

  const [hewan] = useState(() =>
    getStorageData('qurbankan_hewan')
  );

  const [orders] = useState<DashboardOrder[]>(() =>
    getStorageData('qurbankan_pesanan') as DashboardOrder[]
  );

  const menunggu = orders.filter(
    (item) =>
      item.status === 'Menunggu Verifikasi' ||
      item.status === 'Baru'
  ).length;

  const diproses = orders.filter(
    (item) => item.status === 'Diproses'
  ).length;

  const selesai = orders.filter(
    (item) => item.status === 'Selesai'
  ).length;

  const statistics = [
    {
      title: 'Total Peternak',
      value: peternak.length,
      description: 'Peternak terdaftar',
      icon: Store,
      color: 'bg-emerald-50 text-emerald-600',
    },
    {
      title: 'Hewan Ternak',
      value: hewan.length,
      description: 'Hewan terdaftar',
      icon: Beef,
      color: 'bg-orange-50 text-orange-600',
    },
    {
      title: 'Total Pesanan',
      value: orders.length,
      description: 'Seluruh pesanan masuk',
      icon: ShoppingCart,
      color: 'bg-purple-50 text-purple-600',
    },
    {
      title: 'Menunggu Verifikasi',
      value: menunggu,
      description: 'Pesanan perlu diperiksa',
      icon: ClipboardList,
      color: 'bg-amber-50 text-amber-600',
    },
  ];

  const orderSummary = [
    {
      title: 'Menunggu Verifikasi',
      value: menunggu,
      icon: Clock,
      color: 'bg-amber-50 text-amber-600',
    },
    {
      title: 'Sedang Diproses',
      value: diproses,
      icon: TrendingUp,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      title: 'Pesanan Selesai',
      value: selesai,
      icon: CheckCircle,
      color: 'bg-green-50 text-green-600',
    },
  ];

  return (
    <div className="space-y-5">

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Dashboard
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Ringkasan aktivitas marketplace QURBANKAN.
          </p>
        </div>

        <span className="text-xs text-slate-400">
          Admin Pengelola
        </span>
      </div>

      {/* STATISTIK */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statistics.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="bg-white rounded-xl p-4 border border-slate-200/70 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    {item.title}
                  </p>

                  <h2 className="text-2xl font-bold text-slate-900 mt-2">
                    {item.value.toLocaleString('id-ID')}
                  </h2>
                </div>

                <div className={`p-3 rounded-xl ${item.color}`}>
                  <Icon size={21} />
                </div>
              </div>

              <p className="text-xs text-slate-400 mt-3">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* RINGKASAN PESANAN */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {orderSummary.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="bg-white rounded-xl p-4 border border-slate-200/70 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-lg ${item.color}`}>
                  <Icon size={20} />
                </div>

                <div>
                  <p className="text-xs text-slate-500">
                    {item.title}
                  </p>

                  <h3 className="text-xl font-bold text-slate-900 mt-1">
                    {item.value}
                  </h3>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* PESANAN TERBARU */}
      <div className="bg-white rounded-xl border border-slate-200/70 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-slate-900">
                Pesanan Terbaru
              </h2>

              <p className="text-xs text-slate-500 mt-1">
                Daftar transaksi dari marketplace QURBANKAN.
              </p>
            </div>

            <span className="text-xs text-slate-500">
              {orders.length} Pesanan
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-5 py-3 font-medium">ID Pesanan</th>
                <th className="px-5 py-3 font-medium">Pembeli</th>
                <th className="px-5 py-3 font-medium">Hewan</th>
                <th className="px-5 py-3 font-medium">Harga</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {orders.length > 0 ? (
                orders.slice(-5).reverse().map((order) => (
                  <tr
                    key={order.id}
                    className="hover:bg-slate-50 transition-colors"
                  >
                    <td className="px-5 py-3.5 font-medium text-slate-700">
                      {order.id}
                    </td>

                    <td className="px-5 py-3.5">
                      {order.buyer || '-'}
                    </td>

                    <td className="px-5 py-3.5">
                      {order.animal || '-'}
                    </td>

                    <td className="px-5 py-3.5 font-medium">
                      {formatPrice(order.total ?? order.harga)}
                    </td>

                    <td className="px-5 py-3.5">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          order.status === 'Selesai'
                            ? 'bg-green-100 text-green-700'
                            : order.status === 'Diproses'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-amber-100 text-amber-700'
                        }`}
                      >
                        {order.status || '-'}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-12 text-center"
                  >
                    <div className="flex flex-col items-center gap-2">
                      <ShoppingCart
                        size={30}
                        className="text-slate-300"
                      />

                      <p className="text-sm font-medium text-slate-500">
                        Belum ada pesanan
                      </p>

                      <p className="text-xs text-slate-400">
                        Data pesanan akan muncul setelah ada transaksi.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* INFORMASI */}
      <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 flex items-start gap-3">
        <AlertCircle
          className="text-emerald-700 mt-0.5 shrink-0"
          size={20}
        />

        <div>
          <h3 className="text-sm font-semibold text-emerald-900">
            Informasi Admin
          </h3>

          <p className="text-xs text-emerald-800 mt-1 leading-relaxed">
            Pastikan setiap pesanan dan kelayakan hewan diperiksa
            sebelum transaksi dinyatakan selesai.
          </p>
        </div>
      </div>

    </div>
  );
}
