
import { useEffect } from 'react';
import {
  X,
  Wallet,
  User,
  Receipt,
  Calendar,
  CreditCard,
  ShieldCheck,
} from 'lucide-react';

export type PembayaranData = {
  id: string;
  order: string;
  buyer: string;
  method: string;
  date: string;
  amount: string;
  status: string;
};

type PembayaranDetailProps = {
  data: PembayaranData;
  onClose: () => void;
};

export default function PembayaranDetail({
  data,
  onClose,
}: PembayaranDetailProps) {
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleEscape);

    return () => {
      window.removeEventListener('keydown', handleEscape);
    };
  }, [onClose]);

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Berhasil':
        return 'bg-green-100 text-green-700';
      case 'Dana Ditahan':
        return 'bg-blue-100 text-blue-700';
      case 'Menunggu':
        return 'bg-orange-100 text-orange-700';
      default:
        return 'bg-red-100 text-red-700';
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-5 border-b">
          <div>
            <h2 className="font-bold text-base text-slate-900">
              Detail Pembayaran
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Informasi lengkap transaksi pembayaran.
            </p>
          </div>

          <button
            onClick={onClose}
            title="Tutup"
            className="p-2 rounded-lg hover:bg-slate-100"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="bg-green-50 rounded-xl p-4 text-center">
            <Wallet className="mx-auto text-green-700 mb-2" size={25} />

            <p className="text-xs text-slate-500">
              Total Pembayaran
            </p>

            <h2 className="text-xl font-bold text-green-800 mt-1">
              {data.amount}
            </h2>

            <span
              className={`inline-block mt-3 px-3 py-1 rounded-full text-xs font-medium ${getStatusStyle(data.status)}`}
            >
              {data.status}
            </span>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Receipt size={17} className="text-slate-400" />
              <div>
                <p className="text-xs text-slate-500">ID Transaksi</p>
                <p className="text-sm font-medium">{data.id}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Receipt size={17} className="text-slate-400" />
              <div>
                <p className="text-xs text-slate-500">Nomor Pesanan</p>
                <p className="text-sm font-medium">{data.order}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <User size={17} className="text-slate-400" />
              <div>
                <p className="text-xs text-slate-500">Pelanggan</p>
                <p className="text-sm font-medium">{data.buyer}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <CreditCard size={17} className="text-slate-400" />
              <div>
                <p className="text-xs text-slate-500">
                  Metode Pembayaran
                </p>
                <p className="text-sm font-medium">{data.method}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Calendar size={17} className="text-slate-400" />
              <div>
                <p className="text-xs text-slate-500">
                  Tanggal Pembayaran
                </p>
                <p className="text-sm font-medium">{data.date}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <ShieldCheck size={17} className="text-slate-400" />
              <div>
                <p className="text-xs text-slate-500">
                  Status Transaksi
                </p>
                <p className="text-sm font-medium">{data.status}</p>
              </div>
            </div>
          </div>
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
