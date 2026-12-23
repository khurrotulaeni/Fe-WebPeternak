
import { useState, type FormEvent } from 'react';

export type HewanFormData = {
  nama: string;
  jenis: string;
  peternak: string;
  umur: string;
  bobot: string;
  harga: string;
  status: string;
};

type HewanFormProps = {
  initialData?: HewanFormData & { id: string };
  onSubmit: (data: HewanFormData) => void;
  onClose: () => void;
};

export default function HewanForm({
  initialData,
  onSubmit,
  onClose,
}: HewanFormProps) {
  const [form, setForm] = useState<HewanFormData>({
    nama: initialData?.nama || '',
    jenis: initialData?.jenis || 'Sapi',
    peternak: initialData?.peternak || '',
    umur: initialData?.umur || '',
    bobot: initialData?.bobot || '',
    harga: initialData?.harga || '',
    status: initialData?.status || 'Menunggu',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="p-5 border-b">
          <h2 className="text-lg font-bold text-slate-800">
            {initialData ? 'Edit Hewan Ternak' : 'Tambah Hewan Ternak'}
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Lengkapi informasi hewan ternak berikut.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              Nama Hewan
            </label>
            <input
              name="nama"
              value={form.nama}
              onChange={handleChange}
              placeholder="Contoh: Sapi Limousin"
              required
              className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:border-green-600"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Jenis Hewan
            </label>
            <select
              name="jenis"
              value={form.jenis}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:border-green-600"
            >
              <option value="Sapi">Sapi</option>
              <option value="Kambing">Kambing</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Nama Peternak
            </label>
            <input
              name="peternak"
              value={form.peternak}
              onChange={handleChange}
              placeholder="Masukkan nama peternak"
              required
              className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:border-green-600"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Umur Hewan
            </label>
            <input
              name="umur"
              value={form.umur}
              onChange={handleChange}
              placeholder="Contoh: 2 Tahun"
              required
              className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:border-green-600"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Bobot Hewan
            </label>
            <input
              name="bobot"
              value={form.bobot}
              onChange={handleChange}
              placeholder="Contoh: 450 kg"
              required
              className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:border-green-600"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Harga Hewan
            </label>
            <input
              name="harga"
              value={form.harga}
              onChange={handleChange}
              placeholder="Contoh: Rp25.000.000"
              required
              className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:border-green-600"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Status Verifikasi
            </label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:border-green-600"
            >
              <option value="Menunggu">Menunggu</option>
              <option value="Terverifikasi">Terverifikasi</option>
              <option value="Ditolak">Ditolak</option>
            </select>
          </div>

          <div className="flex justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded-lg text-sm text-slate-600 hover:bg-slate-50"
            >
              Batal
            </button>

            <button
              type="submit"
              className="px-4 py-2 bg-[#145331] text-white rounded-lg text-sm hover:bg-green-800"
            >
              {initialData ? 'Simpan Perubahan' : 'Tambah Hewan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
