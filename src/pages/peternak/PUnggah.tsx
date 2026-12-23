
import { useState, type ChangeEvent } from 'react';

export default function PUnggah() {
  const [foto, setFoto] = useState<string[]>([]);
  const [jenis, setJenis] = useState('Sapi');

  const syarat = [
    'Hewan dalam kondisi sehat',
    'Tidak mengalami kebutaan',
    'Tidak pincang atau cacat',
    'Tidak terlalu kurus',
    'Tidak memiliki penyakit berat',
  ];

  const [check, setCheck] = useState<boolean[]>(
    syarat.map(() => false)
  );

  const tambahFoto = (e: ChangeEvent<HTMLInputElement>) => {
  const files = Array.from(e.target.files || []);

  if (foto.length + files.length > 3) {
    alert('Maksimal hanya 3 foto!');
    e.target.value = '';
    return;
  }

  const fotoBaru = files.map((file) =>
    URL.createObjectURL(file)
  );

  setFoto((prev) => [...prev, ...fotoBaru]);
  e.target.value = '';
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

  return (
    <div style={{ padding: 25, background: '#F6F8F7', minHeight: '100vh' }}>

      {/* HEADER */}
      <div style={{ marginBottom: 25 }}>
        <h2 style={{ color: '#145331', margin: 0 }}>
          Unggah Hewan Baru
        </h2>
        <p style={{ color: '#777' }}>
          Lengkapi identitas dan persyaratan kelayakan hewan.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 2fr) minmax(260px, 1fr)',
        gap: 20,
        alignItems: 'start',
        width: '100%',
        boxSizing: 'border-box',
        }}>

        <div>

          {/* FOTO HEWAN */}
          <div style={cardStyle}>
            <h3>Foto Hewan</h3>

            <label style={{
                display: 'block',
                border: '2px dashed #B8CDBF',
                borderRadius: 10,
                padding: 30,
                textAlign: 'center',
                cursor: 'pointer',
                background: '#F8FBF9',
                }}>
                <div style={{ fontSize: 30 }}>📷</div>
                <b>Ambil Foto Hewan</b>
                <p style={{ color: '#888', fontSize: 12 }}>
                    Gunakan kamera untuk mengambil foto hewan.
                </p>

                <input
                type="file"
                accept="image/*"
                capture="environment"
                multiple
                onChange={tambahFoto}
                style={{ display: 'none' }}
                />
            </label>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))',
              gap: 10,
              marginTop: 15,
            }}>
              {foto.map((src, index) => (
                <img
                  key={index}
                  src={src}
                  alt={`Foto hewan ${index + 1}`}
                  style={{
                    width: '100%',
                    height: 100,
                    objectFit: 'cover',
                    borderRadius: 8,
                  }}
                />
              ))}
            </div>
          </div>

          {/* IDENTITAS HEWAN */}
          <div style={cardStyle}>
            <h3>Identitas Hewan</h3>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: 15,
            }}>
              <label style={labelStyle}>
                Nama Hewan
                <input style={inputStyle} placeholder="Nama atau judul hewan" />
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
                <input style={inputStyle} placeholder="Contoh: Limousin" />
              </label>

              <label style={labelStyle}>
                Jenis Kelamin
                <select style={inputStyle}>
                  <option>Jantan</option>
                  <option>Betina</option>
                </select>
              </label>

              <label style={labelStyle}>
                Usia (Tahun)
                <input style={inputStyle} type="number" placeholder="Contoh: 2" />
              </label>

              <label style={labelStyle}>
                Usia (Bulan)
                <input style={inputStyle} type="number" placeholder="Contoh: 6" />
              </label>

              <label style={labelStyle}>
                Bobot Hewan (Kg)
                <input style={inputStyle} type="number" placeholder="Contoh: 450" />
              </label>

              <label style={labelStyle}>
                Harga Hewan (Rp)
                <input style={inputStyle} type="number" placeholder="Contoh: 25000000" />
              </label>
            </div>

            <label style={labelStyle}>
              Lokasi Kandang
              <input style={inputStyle} placeholder="Kota atau Kabupaten" />
            </label>

            <label style={labelStyle}>
              Keterangan Kondisi Hewan
              <textarea
                style={{ ...inputStyle, minHeight: 90 }}
                placeholder="Jelaskan kondisi dan riwayat kesehatan hewan..."
              />
            </label>
          </div>

          {/* SKKH */}
          <div style={cardStyle}>
            <h3>Surat Keterangan Kesehatan Hewan (SKKH)</h3>

            <label style={labelStyle}>
              Nomor SKKH
              <input style={inputStyle} placeholder="Masukkan nomor surat" />
            </label>

            <label style={labelStyle}>
              Upload Berkas SKKH
              <input
                style={inputStyle}
                type="file"
                accept=".pdf,image/*"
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
              <label key={index} style={{
                display: 'flex',
                gap: 10,
                alignItems: 'center',
                marginBottom: 15,
                fontSize: 13,
              }}>
                <input
                  type="checkbox"
                  checked={check[index]}
                  onChange={() => {
                    setCheck(check.map((v, i) =>
                      i === index ? !v : v
                    ));
                  }}
                />
                {item}
              </label>
            ))}
          </div>
        </div>

        {/* PANEL KELAYAKAN */}
        <div style={{
          background: 'white',
          padding: 22,
          borderRadius: 12,
          border: '1px solid #eee',
          position: 'sticky',
          top: 20,
        }}>
          <h3 style={{ marginTop: 0 }}>Pemeriksaan Kelayakan</h3>

          <div style={{
            background: '#FFF4D9',
            padding: 13,
            borderRadius: 8,
            color: '#80621C',
            fontSize: 13,
            marginBottom: 18,
          }}>
            <b>Belum diperiksa</b>
            <p style={{ marginBottom: 0 }}>
              Hasil kelayakan akan ditampilkan setelah pemeriksaan AI.
            </p>
          </div>

          <div style={{ fontSize: 13, lineHeight: 1.8 }}>
            <b>Informasi pemeriksaan:</b>
            <p>Jenis hewan: {jenis}</p>
            <p>Jumlah foto: {foto.length}/3</p>
            <p>Persyaratan fisik: {check.filter(Boolean).length}/{syarat.length}</p>
          </div>

          <div style={{
            background: '#F6F8F7',
            padding: 13,
            borderRadius: 8,
            fontSize: 12,
            color: '#666',
            lineHeight: 1.6,
            marginTop: 15,
          }}>
            Hewan harus memenuhi persyaratan kelayakan sebelum dapat
            diajukan kepada Admin untuk diverifikasi dan ditampilkan
            di marketplace.
          </div>

          <button
            type="button"
            style={{
              width: '100%',
              padding: 12,
              background: '#145331',
              color: 'white',
              border: 'none',
              borderRadius: 8,
              marginTop: 20,
              cursor: 'pointer',
            }}
          >
            Simpan Data Hewan
          </button>
        </div>
      </div>
    </div>
  );
}
