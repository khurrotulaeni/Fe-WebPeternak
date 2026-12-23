
import type { HewanFormData } from './HewanForm';

type Hewan = HewanFormData & {
  id: string;
};

type HewanDetailProps = {
  data: Hewan;
  onClose: () => void;
};

export default function HewanDetail({
  data,
  onClose,
}: HewanDetailProps) {
  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl w-full max-w-lg">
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
            <p className="font-medium text-slate-800">{data.nama}</p>
          </div>

          <div>
            <p className="text-xs text-slate-500">Jenis Hewan</p>
            <p className="font-medium text-slate-800">{data.jenis}</p>
          </div>

          <div>
            <p className="text-xs text-slate-500">Nama Peternak</p>
            <p className="font-medium text-slate-800">{data.peternak}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-slate-500">Umur</p>
              <p className="font-medium text-slate-800">{data.umur}</p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Bobot</p>
              <p className="font-medium text-slate-800">{data.bobot}</p>
            </div>
          </div>

          <div>
            <p className="text-xs text-slate-500">Harga</p>
            <p className="font-medium text-slate-800">{data.harga}</p>
          </div>

          <div>
            <p className="text-xs text-slate-500">Status Verifikasi</p>
            <span
              className={`inline-block mt-1 px-3 py-1 rounded-full text-xs font-medium ${
                data.status === 'Terverifikasi'
                  ? 'bg-green-100 text-green-700'
                  : data.status === 'Menunggu'
                    ? 'bg-amber-100 text-amber-700'
                    : 'bg-red-100 text-red-700'
              }`}
            >
              {data.status}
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
