
import { useState } from 'react';
import {
  Activity,
  CheckCircle,
  AlertTriangle,
  ScanSearch,
  Search,
  Eye,
} from 'lucide-react';

import PemantauanKesehatanDetail, {
  type HealthRecord,
} from '../crud/pemantauan-kesehatan/PemantauanKesehatanDetail';

const STORAGE_KEY = 'qurbankan_pemeriksaan_kesehatan';

export default function PemantauanKesehatanPage() {
  const [healthRecords] = useState<HealthRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) as HealthRecord[] : [];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('Semua');
  const [detailData, setDetailData] = useState<HealthRecord | null>(null);

  const filteredRecords = healthRecords.filter((item) => {
    const matchesFilter =
      filter === 'Semua' ||
      (filter === 'Sehat' && item.result === 'Sehat') ||
      (filter === 'Terindikasi' &&
        item.result === 'Terindikasi Penyakit');

    const keyword = search.toLowerCase();

    const matchesSearch =
      item.id.toLowerCase().includes(keyword) ||
      item.farmer.toLowerCase().includes(keyword) ||
      item.animal.toLowerCase().includes(keyword);

    return matchesFilter && matchesSearch;
  });

  const summary = [
    {
      title: 'Total Pemeriksaan',
      value: healthRecords.length,
      icon: ScanSearch,
      color: 'bg-blue-100 text-blue-600',
    },
    {
      title: 'Hewan Sehat',
      value: healthRecords.filter(
        (item) => item.result === 'Sehat'
      ).length,
      icon: CheckCircle,
      color: 'bg-green-100 text-green-600',
    },
    {
      title: 'Terindikasi Penyakit',
      value: healthRecords.filter(
        (item) => item.result === 'Terindikasi Penyakit'
      ).length,
      icon: AlertTriangle,
      color: 'bg-red-100 text-red-600',
    },
  ];

  return (
    <div className="space-y-5">

      {/* HEADER */}
      <div>
        <h1 className="text-xl font-bold text-slate-900">
          Pemantauan Kesehatan Hewan
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Pantau hasil pemeriksaan kesehatan hewan melalui identifikasi citra.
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

      {/* INFORMASI */}
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-start gap-3">
        <Activity className="text-blue-700 mt-1" size={21} />

        <div>
          <h3 className="text-sm font-semibold text-blue-900">
            Informasi Pemeriksaan Kesehatan
          </h3>
          <p className="text-xs text-blue-800 mt-1">
            Data merupakan hasil pemeriksaan kesehatan hewan menggunakan model klasifikasi citra 
            QURBANKAN sebagai indikasi awal kondisi kesehatan hewan.
          </p>
        </div>
      </div>

      {/* RIWAYAT PEMERIKSAAN */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-4">

        <div className="mb-4">
          <h2 className="font-bold text-sm text-slate-900">
            Riwayat Pemeriksaan
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Daftar hasil pemeriksaan kesehatan hewan dari peternak.
          </p>
        </div>

        {/* FILTER */}
        <div className="flex flex-wrap gap-2 mb-4">
          {['Semua', 'Sehat', 'Terindikasi'].map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`px-3 py-1.5 rounded-full text-xs border transition ${
                filter === item
                  ? 'bg-green-800 text-white border-green-800'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-green-50'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* PENCARIAN */}
        <div className="mb-4">
          <label className="block text-xs font-medium text-slate-700 mb-2">
            Cari Pemeriksaan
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
              placeholder="Cari ID, peternak, atau hewan"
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
                  ID SCAN
                </th>
                <th className="px-3 py-3 font-semibold">PETERNAK</th>
                <th className="px-3 py-3 font-semibold">HEWAN</th>
                <th className="px-3 py-3 font-semibold">JENIS</th>
                <th className="px-3 py-3 font-semibold">TANGGAL</th>
                <th className="px-3 py-3 font-semibold">HASIL PEMERIKSAAN</th>
                <th className="px-3 py-3 font-semibold">TINGKAT KEYAKINAN</th>
                <th className="px-3 py-3 font-semibold">STATUS</th>
                <th className="px-3 py-3 font-semibold rounded-r-lg">
                  AKSI
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredRecords.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50">

                  <td className="px-3 py-4 font-medium text-slate-800">
                    #{item.id}
                  </td>

                  <td className="px-3 py-4">{item.farmer}</td>

                  <td className="px-3 py-4">{item.animal}</td>

                  <td className="px-3 py-4">{item.type}</td>

                  <td className="px-3 py-4">{item.date}</td>

                  <td className="px-3 py-4">{item.result}</td>

                  <td className="px-3 py-4">{item.confidence}</td>

                  <td className="px-3 py-4">
                    <span
                      className={`px-2 py-1 rounded-full text-[10px] ${
                        item.result === 'Sehat'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {item.result === 'Sehat'
                        ? 'Sehat'
                        : 'Perlu Perhatian'}
                    </span>
                  </td>

                  <td className="px-3 py-4">
                    <button
                      onClick={() => setDetailData(item)}
                      title="Lihat Detail"
                      className="p-2 rounded-lg text-green-700 hover:bg-green-50"
                    >
                      <Eye size={16} />
                    </button>
                  </td>

                </tr>
              ))}

              {filteredRecords.length === 0 && (
                <tr>
                  <td
                    colSpan={9}
                    className="text-center py-8 text-slate-400"
                  >
                    {healthRecords.length === 0
                      ? 'Belum ada data pemeriksaan kesehatan.'
                      : 'Data pemeriksaan tidak ditemukan.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="text-xs text-slate-500 mt-4">
          Menampilkan {filteredRecords.length} data pemeriksaan.
        </p>

      </div>

      {/* DETAIL */}
      {detailData && (
        <PemantauanKesehatanDetail
          data={detailData}
          onClose={() => setDetailData(null)}
        />
      )}

    </div>
  );
}
