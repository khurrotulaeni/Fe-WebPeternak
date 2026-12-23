
import { X, Store, Mail, Phone, MapPin, Calendar } from 'lucide-react';
import type { PeternakFormData } from './PeternakForm';
import Badge from '../../components/ui/Badge';

type PeternakDetailProps = {
  data: PeternakFormData & { id: string };
  onClose: () => void;
};

export default function PeternakDetail({
  data,
  onClose
}: PeternakDetailProps) {
  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-xl overflow-hidden">

        <div className="flex justify-between items-center px-6 py-4 border-b">
          <h2 className="font-bold text-lg text-slate-800">
            Detail Peternak
          </h2>

          <button onClick={onClose} className="text-slate-400 hover:text-red-500">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-5">

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#145331] flex items-center justify-center">
              <Store size={24} />
            </div>

            <div>
              <h3 className="font-bold text-slate-800">
                {data.nama}
              </h3>
              <p className="text-xs text-slate-500">
                {data.id}
              </p>
            </div>
          </div>

          <div className="space-y-4 text-sm">

            <div className="flex items-center gap-3">
              <Mail size={17} className="text-slate-400" />
              <span>{data.email}</span>
            </div>

            <div className="flex items-center gap-3">
              <Phone size={17} className="text-slate-400" />
              <span>{data.telepon}</span>
            </div>

            <div className="flex items-center gap-3">
              <MapPin size={17} className="text-slate-400" />
              <span>{data.lokasi}</span>
            </div>

            <div className="flex items-center gap-3">
              <Calendar size={17} className="text-slate-400" />
              <span>{data.tanggal}</span>
            </div>

          </div>

          <div className="pt-4 border-t">
            <p className="text-xs text-slate-500 mb-2">
              Status Verifikasi
            </p>

            <Badge
              type={
                data.status === 'Terverifikasi'
                  ? 'green'
                  : data.status === 'Menunggu'
                    ? 'amber'
                    : 'red'
              }
            >
              {data.status}
            </Badge>
          </div>

          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-lg bg-[#145331] text-white text-sm font-medium hover:bg-[#0f4026]"
          >
            Tutup
          </button>

        </div>
      </div>
    </div>
  );
}
