import { useState, useEffect } from 'react';
import {
  Package,
  Truck,
  CheckCircle,
  Search,
} from 'lucide-react';

type Pengiriman = {
  id: string;
  order: string;
  buyer: string;
  animal: string;
  destination: string;
  courier: string;
  status: string;
};

export default function PengirimanPage() {
  const [shipments] = useState<Pengiriman[]>(() => {
    const saved = localStorage.getItem('qurbankan_pengiriman');

    if (!saved) return [];

    try {
      return JSON.parse(saved) as Pengiriman[];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState('');

  // Simpan data ketika ada perubahan
  useEffect(() => {
    localStorage.setItem(
      'qurbankan_pengiriman',
      JSON.stringify(shipments)
    );
  }, [shipments]);

  const filteredShipments = shipments.filter((item) =>
    `${item.id} ${item.order} ${item.buyer} ${item.animal} ${item.destination}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // LANJUTKAN KODE SUMMARY DAN RETURN KAMU DI SINI

  const summary = [
    {
      title: 'Siap Dikirim',
      value: shipments.filter((item) => item.status === 'Siap Dikirim').length,
      icon: Package,
      color: 'bg-orange-100 text-orange-600',
    },
    {
      title: 'Dalam Perjalanan',
      value: shipments.filter((item) => item.status === 'Dalam Perjalanan').length,
      icon: Truck,
      color: 'bg-blue-100 text-blue-600',
    },
    {
      title: 'Selesai',
      value: shipments.filter((item) => item.status === 'Selesai').length,
      icon: CheckCircle,
      color: 'bg-green-100 text-green-600',
    },
  ];

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Siap Dikirim':
        return 'bg-orange-100 text-orange-700';
      case 'Dalam Perjalanan':
        return 'bg-blue-100 text-blue-700';
      default:
        return 'bg-green-100 text-green-700';
    }
  };

  return (
    <div className="space-y-5">

      {/* HEADER */}
      <div>
        <h1 className="text-xl font-bold text-slate-900">
          Pemantauan Pengiriman
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Pantau proses pengiriman hewan kepada pelanggan.
        </p>
      </div>

      {/* RINGKASAN */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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
                <p className="text-xs text-slate-500">{item.title}</p>
                <h2 className="text-xl font-bold text-slate-900">
                  {item.value}
                </h2>
              </div>
            </div>
          );
        })}
      </div>

      {/* DAFTAR PENGIRIMAN */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-4">

        <div className="mb-4">
          <h2 className="font-bold text-sm text-slate-900">
            Daftar Pengiriman
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Informasi pengiriman pesanan pelanggan.
          </p>
        </div>

        {/* PENCARIAN */}
        <div className="mb-4">
          <label className="block text-xs font-medium text-slate-700 mb-2">
            Cari Pengiriman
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
              placeholder="Cari nomor pesanan atau pelanggan"
              className="w-full border border-slate-300 rounded-lg pl-9 pr-3 py-2 text-xs outline-none focus:border-green-700"
            />
          </div>
        </div>

        {/* TABEL */}
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left whitespace-nowrap">
            <thead className="bg-[#F0EDFC] text-slate-700">
              <tr>
                <th className="px-3 py-3 font-semibold rounded-l-lg">ID PENGIRIMAN</th>
                <th className="px-3 py-3 font-semibold">NO. PESANAN</th>
                <th className="px-3 py-3 font-semibold">PELANGGAN</th>
                <th className="px-3 py-3 font-semibold">HEWAN</th>
                <th className="px-3 py-3 font-semibold">TUJUAN</th>
                <th className="px-3 py-3 font-semibold">PETUGAS</th>
                <th className="px-3 py-3 font-semibold">STATUS</th>
                <th className="px-3 py-3 font-semibold rounded-r-lg text-center">AKSI</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredShipments.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50">
                  <td className="px-3 py-4 font-medium text-slate-800">
                    #{item.id}
                  </td>
                  <td className="px-3 py-4">#{item.order}</td>
                  <td className="px-3 py-4">{item.buyer}</td>
                  <td className="px-3 py-4">{item.animal}</td>
                  <td className="px-3 py-4">{item.destination}</td>
                  <td className="px-3 py-4">{item.courier}</td>
                  <td className="px-3 py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] ${getStatusStyle(item.status)}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-3 py-4 text-center">
                    <button
                      onClick={() => alert(`Detail pengiriman ${item.id}`)}
                      className="font-semibold text-green-800 hover:underline"
                    >
                      Detail
                    </button>
                  </td>
                </tr>
              ))}

              {filteredShipments.length === 0 && (
                <tr>
                  <td colSpan={8} className="text-center py-8 text-slate-400">
                    Data pengiriman tidak ditemukan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="text-xs text-slate-500 mt-4">
          Menampilkan {filteredShipments.length} data pengiriman.
        </p>

      </div>
    </div>
  );
}
