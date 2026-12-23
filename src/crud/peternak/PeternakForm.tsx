
import { useState, type FormEvent } from 'react';
import { X } from 'lucide-react';

export type PeternakFormData = {
  nama: string;
  email: string;
  telepon: string;
  lokasi: string;
  tanggal: string;
  status: string;
};

type PeternakFormProps = {
  initialData?: PeternakFormData;
  onSubmit: (data: PeternakFormData) => void;
  onClose: () => void;
};

export default function PeternakForm({
  initialData,
  onSubmit,
  onClose
}: PeternakFormProps) {
  const [form, setForm] = useState<PeternakFormData>(
    initialData || {
      nama: '',
      email: '',
      telepon: '',
      lokasi: '',
      tanggal: new Date().toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }),
      status: 'Menunggu'
    }
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  const handleChange = (
    field: keyof PeternakFormData,
    value: string
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl overflow-hidden">

        <div className="flex justify-between items-center px-6 py-4 border-b">
          <div>
            <h2 className="font-bold text-lg text-slate-800">
              {initialData ? 'Edit Peternak' : 'Tambah Peternak'}
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Lengkapi informasi peternak.
            </p>
          </div>

          <button onClick={onClose} className="text-slate-400 hover:text-red-500">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">

          <div>
            <label className="text-sm font-medium text-slate-700">
              Nama Peternak
            </label>
            <input
              required
              value={form.nama}
              onChange={(e) => handleChange('nama', e.target.value)}
              className="w-full mt-1 border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#145331]"
              placeholder="Masukkan nama peternak"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className="w-full mt-1 border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#145331]"
              placeholder="nama@email.com"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Nomor Telepon
            </label>
            <input
              required
              value={form.telepon}
              onChange={(e) => handleChange('telepon', e.target.value)}
              className="w-full mt-1 border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#145331]"
              placeholder="Masukkan nomor telepon"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Lokasi
            </label>
            <input
              required
              value={form.lokasi}
              onChange={(e) => handleChange('lokasi', e.target.value)}
              className="w-full mt-1 border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#145331]"
              placeholder="Kabupaten, Provinsi"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Status Verifikasi
            </label>
            <select
              value={form.status}
              onChange={(e) => handleChange('status', e.target.value)}
              className="w-full mt-1 border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#145331]"
            >
              <option value="Menunggu">Menunggu</option>
              <option value="Terverifikasi">Terverifikasi</option>
              <option value="Ditolak">Ditolak</option>
            </select>
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
            >
              Batal
            </button>

            <button
              type="submit"
              className="px-4 py-2 text-sm rounded-lg bg-[#145331] text-white hover:bg-[#0f4026]"
            >
              Simpan
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
