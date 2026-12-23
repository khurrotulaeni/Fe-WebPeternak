
import { useState, useEffect } from 'react';

import {
  Beef,
  CheckCircle,
  Clock,
  Search,
  Eye,
  Plus,
  Pencil,
  Trash2,
} from 'lucide-react';

import Badge from '../components/ui/Badge';

import HewanForm, {
  type HewanFormData,
} from '../crud/hewan/HewanForm';

import HewanDetail from '../crud/hewan/HewanDetail';

type Hewan = HewanFormData & {
  id: string;
};

// Data awal kosong
const hewanData: Hewan[] = [];

export default function HewanPage() {
  // Membaca data dari localStorage
  const [hewan, setHewan] = useState<Hewan[]>(() => {
    const dataTersimpan = localStorage.getItem('qurbankan_hewan');

    if (dataTersimpan) {
      try {
        return JSON.parse(dataTersimpan) as Hewan[];
      } catch {
        return hewanData;
      }
    }

    return hewanData;
  });

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('Semua');

  const [showForm, setShowForm] = useState(false);
  const [editingData, setEditingData] = useState<Hewan | null>(null);
  const [detailData, setDetailData] = useState<Hewan | null>(null);

  // Menyimpan perubahan ke localStorage
  useEffect(() => {
    localStorage.setItem('qurbankan_hewan', JSON.stringify(hewan));
  }, [hewan]);

  // Statistik
  const totalTerverifikasi = hewan.filter(
    (item) => item.status === 'Terverifikasi'
  ).length;

  const totalMenunggu = hewan.filter(
    (item) => item.status === 'Menunggu'
  ).length;

  // Pencarian dan filter
  const filteredData = hewan.filter((item) => {
    const cocokSearch =
      item.nama.toLowerCase().includes(search.toLowerCase()) ||
      item.id.toLowerCase().includes(search.toLowerCase()) ||
      item.peternak.toLowerCase().includes(search.toLowerCase());

    const cocokFilter =
      filter === 'Semua' ||
      item.jenis === filter ||
      item.status === filter;

    return cocokSearch && cocokFilter;
  });

  // TAMBAH DAN EDIT
  const simpanHewan = (data: HewanFormData) => {
    if (editingData) {
      setHewan((prev) =>
        prev.map((item) =>
          item.id === editingData.id
            ? { ...item, ...data }
            : item
        )
      );

      alert('Data hewan berhasil diperbarui!');
    } else {
      const hewanBaru: Hewan = {
        id: `HWN-${Date.now().toString().slice(-6)}`,
        ...data,
      };

      setHewan((prev) => [...prev, hewanBaru]);

      alert('Hewan berhasil ditambahkan!');
    }

    setShowForm(false);
    setEditingData(null);
  };

  // HAPUS
  const hapusHewan = (id: string) => {
    const yakin = window.confirm(
      'Apakah kamu yakin ingin menghapus data hewan ini?'
    );

    if (yakin) {
      setHewan((prev) =>
        prev.filter((item) => item.id !== id)
      );

      alert('Data hewan berhasil dihapus!');
    }
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Manajemen Hewan Ternak
        </h1>

        <p className="text-sm text-slate-500 mt-1">
          Pantau dan verifikasi hewan ternak yang didaftarkan peternak.
        </p>
      </div>

      {/* STATISTIK */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-5 border border-slate-100">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-slate-500">Total Hewan</p>
              <h2 className="text-2xl font-bold mt-2">
                {hewan.length}
              </h2>
            </div>

            <div className="bg-green-50 text-green-700 p-3 rounded-xl">
              <Beef size={22} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 border border-slate-100">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-slate-500">Terverifikasi</p>
              <h2 className="text-2xl font-bold mt-2">
                {totalTerverifikasi}
              </h2>
            </div>

            <div className="bg-blue-50 text-blue-600 p-3 rounded-xl">
              <CheckCircle size={22} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 border border-slate-100">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-slate-500">
                Menunggu Verifikasi
              </p>
              <h2 className="text-2xl font-bold mt-2">
                {totalMenunggu}
              </h2>
            </div>

            <div className="bg-amber-50 text-amber-600 p-3 rounded-xl">
              <Clock size={22} />
            </div>
          </div>
        </div>
      </div>

      {/* DATA HEWAN */}
      <div className="bg-white rounded-xl border border-slate-100 overflow-hidden">
        <div className="p-5 flex flex-col md:flex-row justify-between gap-4">
          <div>
            <h2 className="font-semibold text-slate-800">
              Daftar Hewan Ternak
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Data hewan yang didaftarkan oleh peternak.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative w-full md:w-72">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                placeholder="Cari nama, ID, atau peternak..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full border border-slate-200 rounded-lg pl-10 pr-3 py-2 text-sm outline-none focus:ring-2 focus:ring-green-100 focus:border-green-600"
              />
            </div>

            <button
              onClick={() => {
                setEditingData(null);
                setShowForm(true);
              }}
              className="flex items-center justify-center gap-2 px-4 py-2 bg-[#145331] text-white rounded-lg text-sm"
            >
              <Plus size={18} />
              Tambah Hewan
            </button>
          </div>
        </div>

        {/* FILTER */}
        <div className="px-5 pb-4 flex flex-wrap gap-2">
          {[
            'Semua',
            'Sapi',
            'Kambing',
            'Terverifikasi',
            'Menunggu',
            'Ditolak',
          ].map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                filter === item
                  ? 'bg-[#145331] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* TABEL */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#F0EDFC] text-slate-700">
              <tr>
                <th className="px-5 py-4 font-semibold">ID Hewan</th>
                <th className="px-5 py-4 font-semibold">Nama Hewan</th>
                <th className="px-5 py-4 font-semibold">Jenis</th>
                <th className="px-5 py-4 font-semibold">Peternak</th>
                <th className="px-5 py-4 font-semibold">Umur</th>
                <th className="px-5 py-4 font-semibold">Bobot</th>
                <th className="px-5 py-4 font-semibold">Harga</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 font-semibold text-center">Aksi</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredData.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4 font-medium text-slate-700">
                    {item.id}
                  </td>

                  <td className="px-5 py-4 font-medium text-slate-800">
                    {item.nama}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {item.jenis}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {item.peternak}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {item.umur}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {item.bobot}
                  </td>

                  <td className="px-5 py-4 font-medium text-slate-700">
                    {item.harga}
                  </td>

                  <td className="px-5 py-4">
                    <Badge
                      type={
                        item.status === 'Terverifikasi'
                          ? 'green'
                          : item.status === 'Menunggu'
                            ? 'amber'
                            : 'red'
                      }
                    >
                      {item.status}
                    </Badge>
                  </td>

                  <td className="px-5 py-4 text-center">
                    <div className="flex justify-center gap-1">
                      <button
                        onClick={() => setDetailData(item)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                        title="Detail"
                      >
                        <Eye size={18} />
                      </button>

                      <button
                        onClick={() => {
                          setEditingData(item);
                          setShowForm(true);
                        }}
                        className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg"
                        title="Edit"
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        onClick={() => hapusHewan(item.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                        title="Hapus"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredData.length === 0 && (
                <tr>
                  <td
                    colSpan={9}
                    className="text-center py-8 text-slate-500"
                  >
                    Data hewan tidak ditemukan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="px-5 py-4 border-t border-slate-100 text-sm text-slate-500">
          Menampilkan {filteredData.length} dari {hewan.length} hewan
        </div>
      </div>

      {/* FORM TAMBAH / EDIT */}
      {showForm && (
        <HewanForm
          initialData={editingData || undefined}
          onSubmit={simpanHewan}
          onClose={() => {
            setShowForm(false);
            setEditingData(null);
          }}
        />
      )}

      {/* DETAIL */}
      {detailData && (
        <HewanDetail
          data={detailData}
          onClose={() => setDetailData(null)}
        />
      )}
    </div>
  );
}
