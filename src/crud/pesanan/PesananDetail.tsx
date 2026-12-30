
export type PesananDetailData = {
  id: string;
  buyer: string;
  animal: string;
  farmer: string;
  total: string;
  payment: string;
  status: string;
};

type PesananDetailProps = {
  data: PesananDetailData;
  onClose: () => void;
};

export default function PesananDetail({
  data,
  onClose,
}: PesananDetailProps) {
  const rows = [
    ['No. Pesanan', data.id],
    ['Pembeli', data.buyer],
    ['Hewan', data.animal],
    ['Peternak', data.farmer],
    ['Total', data.total],
    ['Pembayaran', data.payment],
  ];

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
          {rows.map(([label, value]) => (
            <div
              key={label}
              className="flex justify-between gap-4"
            >
              <span className="text-slate-500">{label}</span>
              <span className="text-right font-medium text-slate-800">
                {value}
              </span>
            </div>
          ))}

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
