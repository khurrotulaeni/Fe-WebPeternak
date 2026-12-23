
import { useState, type FormEvent } from 'react';

type PesananFormData = {
  status: string;
  payment: string;
};

type PesananFormProps = {
  initialData: PesananFormData;
  onSubmit: (data: PesananFormData) => void;
  onClose: () => void;
};

export default function PesananForm({
  initialData,
  onSubmit,
  onClose,
}: PesananFormProps) {
  const [status, setStatus] = useState(initialData.status);
  const [payment, setPayment] = useState(initialData.payment);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit({ status, payment });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-xl bg-white p-5 shadow-lg"
      >
        <h2 className="mb-5 text-lg font-bold text-slate-900">
          Perbarui Pesanan
        </h2>

        <div className="mb-4">
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Status Pesanan
          </label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-green-700"
          >
            <option value="Baru">Baru</option>
            <option value="Diproses">Diproses</option>
            <option value="Dikirim">Dikirim</option>
            <option value="Selesai">Selesai</option>
            <option value="Dibatalkan">Dibatalkan</option>
          </select>
        </div>

        <div className="mb-6">
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Status Pembayaran
          </label>
          <select
            value={payment}
            onChange={(e) => setPayment(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-green-700"
          >
            <option value="Menunggu">Menunggu</option>
            <option value="Lunas">Lunas</option>
            <option value="Gagal">Gagal</option>
          </select>
        </div>

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-600"
          >
            Batal
          </button>

          <button
            type="submit"
            className="rounded-lg bg-green-800 px-4 py-2 text-sm font-semibold text-white hover:bg-green-900"
          >
            Simpan
          </button>
        </div>
      </form>
    </div>
  );
}
