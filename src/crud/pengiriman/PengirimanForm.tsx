
import { useState, type FormEvent } from 'react';

export type PengirimanFormData = {
  courier: string;
  status: string;
};

type PengirimanFormProps = {
  initialData: PengirimanFormData;
  onSubmit: (data: PengirimanFormData) => void;
  onClose: () => void;
};

export default function PengirimanForm({
  initialData,
  onSubmit,
  onClose,
}: PengirimanFormProps) {
  const [courier, setCourier] = useState(initialData.courier);
  const [status, setStatus] = useState(initialData.status);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    onSubmit({
      courier: courier.trim(),
      status,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-lg rounded-xl bg-white p-5 shadow-lg">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-semibold text-slate-800">
            Edit Pengiriman
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="text-sm text-slate-500 hover:text-red-500"
          >
            Tutup
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Petugas Pengiriman
            </label>

            <select
              value={courier}
              onChange={(e) => setCourier(e.target.value)}
              className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#145331]"
            >
              <option value="Belum Ditentukan">
                Belum Ditentukan
              </option>
              <option value="Tim Pengiriman 1">
                Tim Pengiriman 1
              </option>
              <option value="Tim Pengiriman 2">
                Tim Pengiriman 2
              </option>
              <option value="Tim Pengiriman 3">
                Tim Pengiriman 3
              </option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Status Pengiriman
            </label>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#145331]"
            >
              <option value="Siap Dikirim">Siap Dikirim</option>
              <option value="Dalam Perjalanan">
                Dalam Perjalanan
              </option>
              <option value="Selesai">Selesai</option>
            </select>
          </div>

          <div className="flex justify-end gap-2 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600"
            >
              Batal
            </button>

            <button
              type="submit"
              className="rounded-lg bg-[#145331] px-4 py-2 text-sm font-medium text-white hover:bg-[#104329]"
            >
              Simpan Perubahan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}