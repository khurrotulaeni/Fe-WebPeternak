
import {
  X,
  Activity,
  User,
  Calendar,
  ScanSearch,
  ShieldCheck,
  Image,
} from 'lucide-react';

export type HealthRecord = {
  id: string;
  farmer: string;
  animal: string;
  type: string;
  date: string;
  result: string;
  confidence: string;
  photos?: string[];
};

type PemantauanKesehatanDetailProps = {
  data: HealthRecord;
  onClose: () => void;
};

export default function PemantauanKesehatanDetail({
  data,
  onClose,
}: PemantauanKesehatanDetailProps) {
  const isHealthy = data.result === 'Sehat';

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">

        <div className="flex items-center justify-between p-5 border-b">
          <div>
            <h2 className="font-bold text-base text-slate-900">
              Detail Pemeriksaan
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Informasi hasil identifikasi kesehatan hewan.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-100"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5 space-y-4">

          <div className={`rounded-xl p-4 text-center ${
            isHealthy ? 'bg-green-50' : 'bg-red-50'
          }`}>
            <Activity
              size={26}
              className={`mx-auto mb-2 ${
                isHealthy ? 'text-green-700' : 'text-red-700'
              }`}
            />

            <p className="text-xs text-slate-500">
              Hasil Identifikasi AI
            </p>

            <h2 className={`text-lg font-bold mt-1 ${
              isHealthy ? 'text-green-800' : 'text-red-800'
            }`}>
              {data.result}
            </h2>

            <p className="text-xs text-slate-600 mt-2">
              Confidence: {data.confidence}
            </p>
          </div>

          <div className="space-y-3">

            <div className="flex items-center gap-3">
              <ScanSearch size={17} className="text-slate-400" />
              <div>
                <p className="text-xs text-slate-500">ID Scan</p>
                <p className="text-sm font-medium">{data.id}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <User size={17} className="text-slate-400" />
              <div>
                <p className="text-xs text-slate-500">Peternak</p>
                <p className="text-sm font-medium">{data.farmer}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Activity size={17} className="text-slate-400" />
              <div>
                <p className="text-xs text-slate-500">Nama Hewan</p>
                <p className="text-sm font-medium">{data.animal}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <ShieldCheck size={17} className="text-slate-400" />
              <div>
                <p className="text-xs text-slate-500">Jenis Hewan</p>
                <p className="text-sm font-medium">{data.type}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Calendar size={17} className="text-slate-400" />
              <div>
                <p className="text-xs text-slate-500">Tanggal Pemeriksaan</p>
                <p className="text-sm font-medium">{data.date}</p>
              </div>
            </div>

          </div>

          <div className="border-t pt-4">
            <div className="flex items-center gap-2 mb-3">
              <Image size={17} className="text-slate-500" />
              <h3 className="text-sm font-semibold text-slate-800">
                Foto Pemeriksaan
              </h3>
            </div>

            {data.photos && data.photos.length > 0 ? (
              <div className="grid grid-cols-3 gap-2">
                {data.photos.map((photo, index) => (
                  <img
                    key={index}
                    src={photo}
                    alt={`Foto pemeriksaan ${index + 1}`}
                    className="w-full h-24 object-cover rounded-lg border"
                  />
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-400">
                Foto pemeriksaan belum tersedia.
              </p>
            )}
          </div>

          <p className="text-xs text-slate-500 bg-slate-50 rounded-lg p-3">
            Hasil AI merupakan indikasi awal dan bukan diagnosis
            medis definitif. Pemeriksaan lanjutan tetap diperlukan.
          </p>

        </div>

        <div className="p-4 border-t flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-green-800 text-white text-xs hover:bg-green-900"
          >
            Tutup
          </button>
        </div>

      </div>
    </div>
  );
}
