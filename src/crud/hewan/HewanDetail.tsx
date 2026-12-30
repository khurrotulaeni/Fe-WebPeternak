
import type { AdminLivestock } from '../../services/livestock';

type HewanDetailProps = {
  data: AdminLivestock;
  onClose: () => void;
};

const formatRupiah = (value: string | number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(Number(value));
};

const formatUmur = (months?: number | null) => {
  if (months === null || months === undefined) return '-';

  const tahun = Math.floor(months / 12);
  const sisaBulan = months % 12;

  if (tahun === 0) return `${sisaBulan} bulan`;
  if (sisaBulan === 0) return `${tahun} tahun`;

  return `${tahun} tahun ${sisaBulan} bulan`;
};

const statusInfo: Record<string, { label: string; className: string }> = {
  pending_verification: {
    label: 'Menunggu',
    className: 'bg-amber-100 text-amber-700',
  },
  available: {
    label: 'Terverifikasi',
    className: 'bg-green-100 text-green-700',
  },
  reserved: {
    label: 'Dipesan',
    className: 'bg-blue-100 text-blue-700',
  },
  sold: {
    label: 'Terjual',
    className: 'bg-slate-100 text-slate-700',
  },
  inactive: {
    label: 'Ditolak',
    className: 'bg-red-100 text-red-700',
  },
};

export default function HewanDetail({
  data,
  onClose,
}: HewanDetailProps) {
  const status = statusInfo[data.status] ?? {
    label: data.status,
    className: 'bg-slate-100 text-slate-700',
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="p-5 border-b flex justify-between items-center">
          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Detail Hewan Ternak
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Informasi lengkap hewan ternak.
            </p>
          </div>

          <button
            onClick={onClose}
            className="text-slate-500 hover:text-slate-800 text-xl"
          >
            ×
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div>
            <p className="text-xs text-slate-500">ID Hewan</p>
            <p className="font-medium text-slate-800">{data.id}</p>
          </div>

          <div>
            <p className="text-xs text-slate-500">Nama Hewan</p>
            <p className="font-medium text-slate-800">{data.title}</p>
          </div>

          <div>
            <p className="text-xs text-slate-500">Jenis Hewan</p>
            <p className="font-medium text-slate-800 capitalize">
              {data.type}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-500">Nama Peternak</p>
            <p className="font-medium text-slate-800">
              {data.seller?.storeName ?? '-'}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-slate-500">Umur</p>
              <p className="font-medium text-slate-800">
                {formatUmur(data.ageMonths)}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Bobot</p>
              <p className="font-medium text-slate-800">
                {data.weightKg ? `${data.weightKg} kg` : '-'}
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs text-slate-500">Harga</p>
            <p className="font-medium text-slate-800">
              {formatRupiah(data.price)}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-500">Lokasi</p>
            <p className="font-medium text-slate-800">
              {data.location || '-'}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-500">Deskripsi</p>
            <p className="font-medium text-slate-800">
              {data.description || '-'}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-500">Catatan Verifikasi</p>
            <p className="font-medium text-slate-800">
              {data.verificationNote || '-'}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-500">Status Verifikasi</p>
            <span
              className={`inline-block mt-1 px-3 py-1 rounded-full text-xs font-medium ${status.className}`}
            >
              {status.label}
            </span>
          </div>
        </div>

        <div className="p-5 border-t flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#145331] text-white rounded-lg text-sm"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}
