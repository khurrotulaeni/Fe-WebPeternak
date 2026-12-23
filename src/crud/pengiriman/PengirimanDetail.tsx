
type Pengiriman = {
  id: string;
  order: string;
  buyer: string;
  animal: string;
  destination: string;
  courier: string;
  status: string;
};

type PengirimanDetailProps = {
  data: Pengiriman;
  onClose: () => void;
};

export default function PengirimanDetail({
  data,
  onClose,
}: PengirimanDetailProps) {
  const detailItems = [
    { label: 'ID Pengiriman', value: `#${data.id}` },
    { label: 'Nomor Pesanan', value: `#${data.order}` },
    { label: 'Nama Pelanggan', value: data.buyer },
    { label: 'Hewan Ternak', value: data.animal },
    { label: 'Tujuan Pengiriman', value: data.destination },
    { label: 'Petugas Pengiriman', value: data.courier },
    { label: 'Status Pengiriman', value: data.status },
  ];

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Siap Dikirim':
        return 'bg-orange-100 text-orange-700';
      case 'Dalam Perjalanan':
        return 'bg-blue-100 text-blue-700';
      default:
        return 'bg-green-100 text-green-700';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-lg rounded-xl bg-white p-5 shadow-lg">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-800">
            Detail Pengiriman
          </h2>

          <button
            onClick={onClose}
            className="text-sm text-slate-500 hover:text-red-500"
          >
            Tutup
          </button>
        </div>

        <div className="space-y-4">
          {detailItems.map((item) => (
            <div
              key={item.label}
              className="flex flex-col gap-1 border-b border-slate-100 pb-3 sm:flex-row sm:justify-between"
            >
              <span className="text-sm text-slate-500">
                {item.label}
              </span>

              {item.label === 'Status Pengiriman' ? (
                <span
                  className={`w-fit rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(data.status)}`}
                >
                  {data.status}
                </span>
              ) : (
                <span className="text-sm font-medium text-slate-800">
                  {item.value}
                </span>
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="rounded-lg bg-[#145331] px-4 py-2 text-sm font-medium text-white hover:bg-[#104329]"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}
