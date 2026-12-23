
import { useState, useEffect } from 'react';

import {
  Store,
  UserCheck,
  Clock,
  Search,
  Eye,
  Plus,
  Pencil,
  Trash2,
} from 'lucide-react';

import Badge from '../components/ui/Badge';
import PeternakForm, {
  type PeternakFormData
} from '../crud/peternak/PeternakForm';

import PeternakDetail from '../crud/peternak/PeternakDetail';

type Peternak = PeternakFormData & {
  id: string;
};

export default function PeternakPage() {
  const [peternakData, setPeternakData] = useState<Peternak[]>(() => {
    try {
      const saved = localStorage.getItem('qurbankan_peternak');
      return saved ? JSON.parse(saved) as Peternak[] : [];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('Semua');

  const [showForm, setShowForm] = useState(false);
  const [editData, setEditData] = useState<Peternak | null>(null);
  const [detailData, setDetailData] = useState<Peternak | null>(null);

  useEffect(() => {
    localStorage.setItem(
      'qurbankan_peternak',
      JSON.stringify(peternakData)
    );
  }, [peternakData]);

  const handleSubmit = (data: PeternakFormData) => {
    if (editData) {
      setPeternakData((prev) =>
        prev.map((item) =>
          item.id === editData.id
            ? { ...data, id: editData.id }
            : item
        )
      );
    } else {
      const newPeternak: Peternak = {
        ...data,
        id: `PTR-${Date.now()}`
      };

      setPeternakData((prev) => [...prev, newPeternak]);
    }

    setShowForm(false);
    setEditData(null);
  };

  const handleDelete = (id: string) => {
    const yakin = window.confirm(
      'Apakah kamu yakin ingin menghapus data peternak ini?'
    );

    if (yakin) {
      setPeternakData((prev) =>
        prev.filter((item) => item.id !== id)
      );
    }
  };

  const filteredData = peternakData.filter((peternak) => {
    const cocokSearch =
      peternak.nama.toLowerCase().includes(search.toLowerCase()) ||
      peternak.email.toLowerCase().includes(search.toLowerCase()) ||
      peternak.id.toLowerCase().includes(search.toLowerCase());

    const cocokFilter =
      filter === 'Semua' || peternak.status === filter;

    return cocokSearch && cocokFilter;
  });

  const total = peternakData.length;

  const terverifikasi = peternakData.filter(
    (item) => item.status === 'Terverifikasi'
  ).length;

  const menunggu = peternakData.filter(
    (item) => item.status === 'Menunggu'
  ).length;

  return (
    <div className="space-y-5">

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Manajemen Peternak
          </h1>

          <p className="text-sm text-slate-500 mt-1">
            Kelola data dan verifikasi akun peternak QURBANKAN.
          </p>
        </div>

        <button
          onClick={() => {
            setEditData(null);
            setShowForm(true);
          }}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#145331] text-white rounded-lg text-sm font-medium hover:bg-[#0f4026]"
        >
          <Plus size={17} />
          Tambah Peternak
        </button>
      </div>

      {/* STATISTIK */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <div className="bg-white rounded-xl p-4 border border-slate-200/70 shadow-sm">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-xs text-slate-500">Total Peternak</p>
              <h2 className="text-2xl font-bold mt-2">{total}</h2>
            </div>

            <div className="bg-green-50 text-green-700 p-3 rounded-xl">
              <Store size={21} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 border border-slate-200/70 shadow-sm">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-xs text-slate-500">Terverifikasi</p>
              <h2 className="text-2xl font-bold mt-2">{terverifikasi}</h2>
            </div>

            <div className="bg-blue-50 text-blue-600 p-3 rounded-xl">
              <UserCheck size={21} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 border border-slate-200/70 shadow-sm">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-xs text-slate-500">Menunggu Verifikasi</p>
              <h2 className="text-2xl font-bold mt-2">{menunggu}</h2>
            </div>

            <div className="bg-amber-50 text-amber-600 p-3 rounded-xl">
              <Clock size={21} />
            </div>
          </div>
        </div>

      </div>

      {/* DATA PETERNAK */}
      <div className="bg-white rounded-xl border border-slate-200/70 shadow-sm overflow-hidden">

        <div className="p-5 flex flex-col md:flex-row justify-between gap-4">
          <div>
            <h2 className="font-semibold text-slate-800">
              Data Peternak
            </h2>

            <p className="text-xs text-slate-500 mt-1">
              Daftar peternak yang terdaftar di QURBANKAN.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              placeholder="Cari nama, email, atau ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-slate-200 rounded-lg pl-9 pr-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-green-100 focus:border-green-600"
            />
          </div>
        </div>

        {/* FILTER */}
        <div className="px-5 pb-4 flex flex-wrap gap-2">
          {['Semua', 'Terverifikasi', 'Menunggu', 'Ditolak'].map(
            (item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`px-4 py-2 rounded-lg text-xs font-medium transition ${
                  filter === item
                    ? 'bg-[#145331] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {item}
              </button>
            )
          )}
        </div>

        {/* TABEL */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">

            <thead className="bg-[#F0EDFC] text-slate-700">
              <tr>
                <th className="px-5 py-3.5 font-semibold">ID Peternak</th>
                <th className="px-5 py-3.5 font-semibold">Nama Peternak</th>
                <th className="px-5 py-3.5 font-semibold">Email</th>
                <th className="px-5 py-3.5 font-semibold">No. Telepon</th>
                <th className="px-5 py-3.5 font-semibold">Lokasi</th>
                <th className="px-5 py-3.5 font-semibold">Tanggal Daftar</th>
                <th className="px-5 py-3.5 font-semibold">Status</th>
                <th className="px-5 py-3.5 font-semibold text-center">Aksi</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">

              {filteredData.map((peternak) => (
                <tr key={peternak.id} className="hover:bg-slate-50">

                  <td className="px-5 py-3.5 font-medium text-slate-700">
                    {peternak.id}
                  </td>

                  <td className="px-5 py-3.5 font-medium text-slate-800">
                    {peternak.nama}
                  </td>

                  <td className="px-5 py-3.5 text-slate-600">
                    {peternak.email}
                  </td>

                  <td className="px-5 py-3.5 text-slate-600">
                    {peternak.telepon}
                  </td>

                  <td className="px-5 py-3.5 text-slate-600">
                    {peternak.lokasi}
                  </td>

                  <td className="px-5 py-3.5 text-slate-600">
                    {peternak.tanggal}
                  </td>

                  <td className="px-5 py-3.5">
                    <Badge
                      type={
                        peternak.status === 'Terverifikasi'
                          ? 'green'
                          : peternak.status === 'Menunggu'
                            ? 'amber'
                            : 'red'
                      }
                    >
                      {peternak.status}
                    </Badge>
                  </td>

                  <td className="px-5 py-3.5">
                    <div className="flex justify-center gap-1">

                      <button
                        onClick={() => setDetailData(peternak)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                        title="Detail"
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        onClick={() => {
                          setEditData(peternak);
                          setShowForm(true);
                        }}
                        className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg"
                        title="Edit"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        onClick={() => handleDelete(peternak.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                        title="Hapus"
                      >
                        <Trash2 size={17} />
                      </button>

                    </div>
                  </td>
                </tr>
              ))}

              {filteredData.length === 0 && (
                <tr>
                  <td colSpan={8} className="text-center py-12">
                    <div className="flex flex-col items-center gap-2">
                      <Store size={30} className="text-slate-300" />

                      <p className="text-sm font-medium text-slate-500">
                        {peternakData.length === 0
                          ? 'Belum ada data peternak'
                          : 'Data peternak tidak ditemukan'}
                      </p>

                      <p className="text-xs text-slate-400">
                        Data peternak akan muncul di halaman ini.
                      </p>
                    </div>
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>

        <div className="px-5 py-4 border-t border-slate-100 text-xs text-slate-500">
          Menampilkan {filteredData.length} dari {total} peternak
        </div>
      </div>

      {/* FORM */}
      {showForm && (
        <PeternakForm
          initialData={editData || undefined}
          onSubmit={handleSubmit}
          onClose={() => {
            setShowForm(false);
            setEditData(null);
          }}
        />
      )}

      {/* DETAIL */}
      {detailData && (
        <PeternakDetail
          data={detailData}
          onClose={() => setDetailData(null)}
        />
      )}

    </div>
  );
}
