
type PengaduanFormProps = {
  status: string;
  onSubmit: (status: string) => void;
  onClose: () => void;
};

export default function PengaduanForm({
  status,
  onSubmit,
  onClose,
}: PengaduanFormProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-sm p-5">

        <h2 className="text-base font-bold text-slate-900 mb-4">
          Ubah Status Pengaduan
        </h2>

        <label className="block text-xs font-medium text-slate-700 mb-2">
          Status Pengaduan
        </label>

        <select
          value={status}
          onChange={(e) => onSubmit(e.target.value)}
          className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-green-700"
        >
          <option value="Terbuka">Terbuka</option>
          <option value="Ditinjau">Ditinjau</option>
          <option value="Selesai">Selesai</option>
        </select>

        <div className="flex justify-end mt-5">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-100 text-slate-600 rounded-lg text-xs hover:bg-slate-200"
          >
            Tutup
          </button>
        </div>

      </div>
    </div>
  );
}
