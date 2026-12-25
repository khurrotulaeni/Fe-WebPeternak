
import { useState, type ChangeEvent } from 'react';
import type { Hewan, HasilPrediksi } from './PHewan';

type Props = {
  data: Hewan | null;
  onSelesai: () => void;
};

const STORAGE_KEY = 'qurbankan_peternak_hewan';
const API_URL = 'http://127.0.0.1:8000/predict';

const ambilAngka = (nilai?: string) => {
  return nilai?.replace(/\D/g, '') || '';
};

const ambilUsia = (nilai?: string, bagian?: string) => {
  const hasil = nilai?.match(new RegExp(`(\\d+)\\s*${bagian}`, 'i'));
  return hasil?.[1] || '';
};

const ambilHewanTersimpan = (): Hewan[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    const hasil: unknown = data ? JSON.parse(data) : [];

    return Array.isArray(hasil) ? (hasil as Hewan[]) : [];
  } catch {
    return [];
  }
};

export default function PUnggah({ data, onSelesai }: Props) {
  const syarat = [
    'Hewan dalam kondisi sehat',
    'Tidak mengalami kebutaan',
    'Tidak pincang atau cacat',
    'Tidak terlalu kurus',
    'Tidak memiliki penyakit berat',
  ];

  const [foto, setFoto] = useState<string[]>(data?.foto || []);
  const [fileFoto, setFileFoto] = useState<File[]>([]);
  const [hasilPrediksi, setHasilPrediksi] =
    useState<HasilPrediksi | null>(data?.hasilPrediksi || null);

  const [sedangMemeriksa, setSedangMemeriksa] = useState(false);
  const [fotoBerubah, setFotoBerubah] = useState(false);

  const [jenis, setJenis] = useState(data?.jenis || 'Sapi');
  const [nama, setNama] = useState(data?.nama || '');
  const [ras, setRas] = useState(data?.ras || '');
  const [kelamin, setKelamin] = useState(data?.kelamin || 'Jantan');

  const [usiaTahun, setUsiaTahun] = useState(
    data?.usiaTahun || ambilUsia(data?.usia, 'tahun')
  );

  const [usiaBulan, setUsiaBulan] = useState(
    data?.usiaBulan || ambilUsia(data?.usia, 'bulan')
  );

  const [bobot, setBobot] = useState(ambilAngka(data?.bobot));
  const [harga, setHarga] = useState(ambilAngka(data?.harga));
  const [lokasi, setLokasi] = useState(data?.lokasi || '');
  const [kondisi, setKondisi] = useState(data?.kondisi || '');

  const [check, setCheck] = useState<boolean[]>(
    data?.check || syarat.map(() => false)
  );

  // MENAMBAHKAN FOTO
  const tambahFoto = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);

    if (foto.length + files.length > 3) {
      alert('Maksimal hanya 3 foto!');
      e.target.value = '';
      return;
    }

    if (files.some((file) => !file.type.startsWith('image/'))) {
      alert('Semua file harus berupa gambar!');
      e.target.value = '';
      return;
    }

    try {
      const fotoBaru = await Promise.all(
        files.map(
          (file) =>
            new Promise<string>((resolve, reject) => {
              const reader = new FileReader();

              reader.onload = () => resolve(reader.result as string);
              reader.onerror = () => reject(
                new Error('Gagal membaca foto.')
              );

              reader.readAsDataURL(file);
            })
        )
      );

      setFoto((prev) => [...prev, ...fotoBaru]);
      setFileFoto((prev) => [...prev, ...files]);

      setFotoBerubah(true);
      setHasilPrediksi(null);
    } catch {
      alert('Gagal membaca foto. Silakan pilih kembali.');
    }

    e.target.value = '';
  };

  // MENGHAPUS FOTO
  const hapusFoto = (index: number) => {
    const jumlahFotoLama = data?.foto?.length || 0;

    setFoto((prev) => prev.filter((_, i) => i !== index));

    if (index >= jumlahFotoLama) {
      const indexFileBaru = index - jumlahFotoLama;

      setFileFoto((prev) =>
        prev.filter((_, i) => i !== indexFileBaru)
      );
    }

    setFotoBerubah(true);
    setHasilPrediksi(null);
  };

  // MEMERIKSA KELAYAKAN
  const periksaKelayakan = async () => {
    if (foto.length !== 3) {
      alert('Silakan unggah tepat 3 foto hewan!');
      return;
    }

    if (!fotoBerubah && hasilPrediksi) {
      alert('Foto sudah pernah diperiksa. Hasil pemeriksaan masih digunakan.');
      return;
    }

    if (fileFoto.length !== 3) {
      alert(
        'Untuk pemeriksaan ulang, silakan unggah kembali ketiga foto hewan.'
      );
      return;
    }

    setSedangMemeriksa(true);

    try {
      const formData = new FormData();

      fileFoto.forEach((file) => {
        formData.append('images', file);
      });

      const response = await fetch(API_URL, {
        method: 'POST',
        body: formData,
      });

      const hasil = await response.json();

      if (!response.ok) {
        throw new Error(
          hasil.detail || 'Pemeriksaan kelayakan gagal.'
        );
      }

      setHasilPrediksi(hasil as HasilPrediksi);
      setFotoBerubah(false);
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : 'Tidak dapat menghubungi backend FastAPI.'
      );
    } finally {
      setSedangMemeriksa(false);
    }
  };

  // MENYIMPAN DATA HEWAN
  const simpanData = () => {
    if (!nama.trim() || !ras.trim() || !bobot || !harga || !lokasi.trim()) {
      alert('Mohon lengkapi identitas hewan terlebih dahulu!');
      return;
    }

    if (foto.length !== 3) {
      alert('Silakan unggah tepat 3 foto hewan!');
      return;
    }

    // Foto yang diubah wajib diperiksa ulang.
    if (fotoBerubah) {
      alert('Foto berubah. Silakan periksa kelayakan kembali!');
      return;
    }

    // Hewan baru wajib memiliki hasil pemeriksaan.
    if (!data && !hasilPrediksi) {
      alert('Silakan periksa kelayakan 3 foto terlebih dahulu!');
      return;
    }

    // Jika hasil pemeriksaan tersedia, pastikan hewan lolos.
    if (
      hasilPrediksi &&
      !hasilPrediksi.kesimpulan_akhir.bisa_upload_marketplace
    ) {
      alert('Hewan belum lolos pemeriksaan. Data belum dapat disimpan.');
      return;
    }

    const hewanBaru: Hewan = {
      id: data?.id || Date.now(),
      nama: nama.trim(),
      jenis,
      ras,
      kelamin,
      usia: `${usiaTahun || '0'} tahun ${usiaBulan || '0'} bulan`,
      usiaTahun,
      usiaBulan,
      bobot,
      harga,
      lokasi: lokasi.trim(),
      kondisi,
      foto,
      check,
      hasilPrediksi,
      status: data?.status || 'Pending',
      keterangan:
        data?.keterangan ||
        'Lolos pemeriksaan citra dan menunggu verifikasi Admin.',
    };

    const tersimpan = ambilHewanTersimpan();

    const sudahAda = tersimpan.some(
      (item) => item.id === hewanBaru.id
    );

    const hasil = data
      ? sudahAda
        ? tersimpan.map((item) =>
            item.id === hewanBaru.id ? hewanBaru : item
          )
        : [...tersimpan, hewanBaru]
      : [...tersimpan, hewanBaru];

    localStorage.setItem(STORAGE_KEY, JSON.stringify(hasil));

    alert(
      data
        ? 'Data hewan berhasil diperbarui!'
        : 'Hewan berhasil diunggah dan menunggu verifikasi Admin!'
    );

    onSelesai();
  };

  const inputStyle = {
    width: '100%',
    padding: 11,
    border: '1px solid #ddd',
    borderRadius: 8,
    boxSizing: 'border-box' as const,
    marginTop: 7,
  };

  const labelStyle = {
    display: 'block',
    fontSize: 13,
    fontWeight: 600,
    marginBottom: 15,
  };

  const cardStyle = {
    background: 'white',
    padding: 22,
    borderRadius: 12,
    border: '1px solid #eee',
    marginBottom: 18,
  };

  const bisaSimpan =
  !fotoBerubah &&
  (
    hasilPrediksi?.kesimpulan_akhir.bisa_upload_marketplace === true ||
    (!!data && !data.hasilPrediksi)
  );

  return (
    <div style={{ padding: 25, background: '#F6F8F7', minHeight: '100vh' }}>
      <div style={{ marginBottom: 25 }}>
        <h2 style={{ color: '#145331', margin: 0 }}>
          {data ? 'Perbaiki Data Hewan' : 'Unggah Hewan Baru'}
        </h2>

        <p style={{ color: '#777' }}>
          Lengkapi identitas dan persyaratan kelayakan hewan.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 2fr) minmax(260px, 1fr)',
          gap: 20,
          alignItems: 'start',
          width: '100%',
          boxSizing: 'border-box',
        }}
      >
        <div>
          {/* FOTO HEWAN */}
          <div style={cardStyle}>
            <h3>Foto Hewan</h3>

            <label
              style={{
                display: 'block',
                border: '2px dashed #B8CDBF',
                borderRadius: 10,
                padding: 30,
                textAlign: 'center',
                cursor: 'pointer',
                background: '#F8FBF9',
              }}
            >
              <div style={{ fontSize: 30 }}>📷</div>
              <b>Ambil Foto Hewan</b>

              <p style={{ color: '#888', fontSize: 12 }}>
                Pilih foto hewan dari perangkat. Maksimal 3 foto.
              </p>

              <input
                type="file"
                accept="image/*"
                multiple
                onChange={tambahFoto}
                style={{ display: 'none' }}
              />
            </label>

            <p style={{ fontSize: 12, color: '#777' }}>
              Foto terunggah: {foto.length}/3
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))',
                gap: 10,
                marginTop: 15,
              }}
            >
              {foto.map((src, index) => (
                <div key={index}>
                  <img
                    src={src}
                    alt={`Foto hewan ${index + 1}`}
                    style={{
                      width: '100%',
                      height: 100,
                      objectFit: 'cover',
                      borderRadius: 8,
                    }}
                  />

                  <button
                    type="button"
                    onClick={() => hapusFoto(index)}
                    style={{ width: '100%', marginTop: 5 }}
                  >
                    Hapus
                  </button>
                </div>
              ))}
            </div>

            {data && !fotoBerubah && hasilPrediksi && (
              <p style={{ color: '#145331', fontSize: 12 }}>
                Foto dan hasil pemeriksaan sebelumnya masih digunakan.
              </p>
            )}

            {fotoBerubah && (
              <p style={{ color: '#B7791F', fontSize: 12 }}>
                Foto berubah. Silakan lakukan pemeriksaan ulang.
              </p>
            )}
          </div>

          {/* IDENTITAS HEWAN */}
          <div style={cardStyle}>
            <h3>Identitas Hewan</h3>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: 15,
              }}
            >
              <label style={labelStyle}>
                Nama Hewan
                <input
                  style={inputStyle}
                  placeholder="Nama atau judul hewan"
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                />
              </label>

              <label style={labelStyle}>
                Jenis Hewan
                <select
                  style={inputStyle}
                  value={jenis}
                  onChange={(e) => setJenis(e.target.value)}
                >
                  <option>Sapi</option>
                  <option>Kambing</option>
                </select>
              </label>

              <label style={labelStyle}>
                Ras Hewan
                <input
                  style={inputStyle}
                  placeholder="Contoh: Limousin"
                  value={ras}
                  onChange={(e) => setRas(e.target.value)}
                />
              </label>

              <label style={labelStyle}>
                Jenis Kelamin
                <select
                  style={inputStyle}
                  value={kelamin}
                  onChange={(e) => setKelamin(e.target.value)}
                >
                  <option>Jantan</option>
                  <option>Betina</option>
                </select>
              </label>

              <label style={labelStyle}>
                Usia (Tahun)
                <input
                  style={inputStyle}
                  type="number"
                  min="0"
                  placeholder="Contoh: 2"
                  value={usiaTahun}
                  onChange={(e) => setUsiaTahun(e.target.value)}
                />
              </label>

              <label style={labelStyle}>
                Usia (Bulan)
                <input
                  style={inputStyle}
                  type="number"
                  min="0"
                  max="11"
                  placeholder="Contoh: 6"
                  value={usiaBulan}
                  onChange={(e) => setUsiaBulan(e.target.value)}
                />
              </label>

              <label style={labelStyle}>
                Bobot Hewan (Kg)
                <input
                  style={inputStyle}
                  type="number"
                  min="1"
                  placeholder="Contoh: 450"
                  value={bobot}
                  onChange={(e) => setBobot(e.target.value)}
                />
              </label>

              <label style={labelStyle}>
                Harga Hewan (Rp)
                <input
                  style={inputStyle}
                  type="number"
                  min="1"
                  placeholder="Contoh: 25000000"
                  value={harga}
                  onChange={(e) => setHarga(e.target.value)}
                />
              </label>
            </div>

            <label style={labelStyle}>
              Lokasi Kandang
              <input
                style={inputStyle}
                placeholder="Kota atau Kabupaten"
                value={lokasi}
                onChange={(e) => setLokasi(e.target.value)}
              />
            </label>

            <label style={labelStyle}>
              Keterangan Kondisi Hewan
              <textarea
                style={{ ...inputStyle, minHeight: 90 }}
                placeholder="Jelaskan kondisi dan riwayat kesehatan hewan..."
                value={kondisi}
                onChange={(e) => setKondisi(e.target.value)}
              />
            </label>
          </div>

          {/* KONDISI FISIK */}
          <div style={cardStyle}>
            <h3>Pernyataan Kondisi Fisik</h3>

            <p style={{ color: '#777', fontSize: 13 }}>
              Pastikan seluruh kondisi berikut terpenuhi.
            </p>

            {syarat.map((item, index) => (
              <label
                key={index}
                style={{
                  display: 'flex',
                  gap: 10,
                  alignItems: 'center',
                  marginBottom: 15,
                  fontSize: 13,
                }}
              >
                <input
                  type="checkbox"
                  checked={check[index] || false}
                  onChange={() => {
                    setCheck((prev) =>
                      prev.map((nilai, i) =>
                        i === index ? !nilai : nilai
                      )
                    );
                  }}
                />
                {item}
              </label>
            ))}
          </div>
        </div>

        {/* PANEL PEMERIKSAAN */}
        <div
          style={{
            background: 'white',
            padding: 22,
            borderRadius: 12,
            border: '1px solid #eee',
            position: 'sticky',
            top: 20,
          }}
        >
          <h3 style={{ marginTop: 0 }}>Pemeriksaan Kelayakan</h3>

          {!hasilPrediksi && (
            <div
              style={{
                background: '#FFF4D9',
                padding: 13,
                borderRadius: 8,
                color: '#80621C',
                fontSize: 13,
                marginBottom: 18,
              }}
            >
              <b>Belum diperiksa</b>
              <p style={{ marginBottom: 0 }}>
                Unggah 3 foto untuk memulai pemeriksaan kelayakan.
              </p>
            </div>
          )}

          {hasilPrediksi && (
            <div
              style={{
                background: bisaSimpan ? '#E8F5EC' : '#FFF4D9',
                padding: 13,
                borderRadius: 8,
                color: bisaSimpan ? '#145331' : '#80621C',
                fontSize: 13,
                marginBottom: 18,
              }}
            >
              <b>{hasilPrediksi.kesimpulan_akhir.status}</b>

              <p style={{ marginBottom: 0 }}>
                {hasilPrediksi.kesimpulan_akhir.keterangan}
              </p>

              <p style={{ marginBottom: 0 }}>
                Spesies: {hasilPrediksi.kesimpulan_akhir.spesies || '-'}
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={periksaKelayakan}
            disabled={
              sedangMemeriksa ||
              foto.length !== 3 ||
              (!fotoBerubah && !!hasilPrediksi)
            }
            style={{
              width: '100%',
              padding: 12,
              background:
                sedangMemeriksa ||
                foto.length !== 3 ||
                (!fotoBerubah && !!hasilPrediksi)
                  ? '#aaa'
                  : '#145331',
              color: 'white',
              border: 'none',
              borderRadius: 8,
              cursor:
                sedangMemeriksa ||
                foto.length !== 3 ||
                (!fotoBerubah && !!hasilPrediksi)
                  ? 'not-allowed'
                  : 'pointer',
              marginBottom: 18,
            }}
          >
            {sedangMemeriksa
              ? 'Sedang Memeriksa...'
              : hasilPrediksi && !fotoBerubah
                ? 'Foto Sudah Diperiksa'
                : 'Periksa Kelayakan 3 Foto'}
          </button>

          {hasilPrediksi && (
            <div style={{ fontSize: 13, lineHeight: 1.7 }}>
              <b>Hasil Setiap Foto:</b>

              {hasilPrediksi.hasil_per_foto.map((item) => (
                <div
                  key={item.foto_ke}
                  style={{
                    background: '#F6F8F7',
                    padding: 12,
                    borderRadius: 8,
                    marginTop: 10,
                  }}
                >
                  <b>Foto {item.foto_ke}</b>

                  <p style={{ margin: '5px 0' }}>
                    Spesies: {item.spesies}
                  </p>

                  <p style={{ margin: '5px 0' }}>
                    Kondisi: {item.kondisi || '-'}
                  </p>

                  <p style={{ margin: '5px 0' }}>
                    Status: {item.status}
                  </p>

                  <p style={{ margin: '5px 0' }}>
                    Confidence spesies:{' '}
                    {Number(item.spesies_confidence).toFixed(2)}%
                  </p>

                  {item.kondisi_confidence !== null && (
                    <p style={{ margin: '5px 0' }}>
                      Confidence kondisi:{' '}
                      {Number(item.kondisi_confidence).toFixed(2)}%
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          <div
            style={{
              background: '#F6F8F7',
              padding: 13,
              borderRadius: 8,
              fontSize: 12,
              color: '#666',
              lineHeight: 1.6,
              marginTop: 15,
            }}
          >
            Pemeriksaan citra merupakan pemeriksaan awal berdasarkan foto.
            Hasil ini bukan pengganti pemeriksaan dokter hewan maupun
            verifikasi kelayakan kurban secara menyeluruh oleh Admin.
          </div>

          <button
            type="button"
            onClick={simpanData}
            disabled={!bisaSimpan}
            style={{
              width: '100%',
              padding: 12,
              background: bisaSimpan ? '#145331' : '#aaa',
              color: 'white',
              border: 'none',
              borderRadius: 8,
              marginTop: 20,
              cursor: bisaSimpan ? 'pointer' : 'not-allowed',
            }}
          >
            {data ? 'Simpan Perubahan' : 'Simpan Data Hewan'}
          </button>
        </div>
      </div>
    </div>
  );
}