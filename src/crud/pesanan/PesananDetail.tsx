
type Pesanan = {
  id: string;
  buyer: string;
  animal: string;
  farmer: string;
  total: string;
  payment: string;
  status: string;
};

type PesananDetailProps = {
  data: Pesanan;
  onClose: () => void;
};

export default function PesananDetail({
  data,
  onClose,
}: PesananDetailProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-lg rounded-xl bg-white p-5 shadow-lg">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            Detail Pesanan
          </h2>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-slate-800"
          >
            ✕
          </button>
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between gap-4">
            <span className="text-slate-500">No. Pesanan</span>
            <span className="font-medium">{data.id}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-slate-500">Pembeli</span>
            <span className="font-medium">{data.buyer}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-slate-500">Hewan</span>
            <span className="font-medium">{data.animal}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-slate-500">Peternak</span>
            <span className="font-medium">{data.farmer}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-slate-500">Total</span>
            <span className="font-medium">{data.total}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-slate-500">Pembayaran</span>
            <span className="font-medium">{data.payment}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-slate-500">Status Pesanan</span>
            <span className="font-semibold text-green-800">
              {data.status}
            </span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full rounded-lg bg-green-800 py-2.5 text-sm font-semibold text-white hover:bg-green-900"
        >
          Tutup
        </button>
      </div>
    </div>
  );
}
