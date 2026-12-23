
type Props = {
  onUnggah: () => void;
};

export default function PDashboard({ onUnggah }: Props) {
  const statistik = [
    { label: 'Hewan Tayang', jumlah: 8, warna: '#E5F5EB', icon: '✓' },
    { label: 'Menunggu Verifikasi', jumlah: 3, warna: '#FFF4D9', icon: '◷' },
    { label: 'Pending', jumlah: 2, warna: '#FDECEC', icon: '!' },
    { label: 'Upload Ulang', jumlah: 1, warna: '#EAF0FF', icon: '↻' },
  ];

  const aktivitas = [
    { nama: 'Sapi Limousin', status: 'Disetujui', warna: '#DDF4E5' },
    { nama: 'Kambing Etawa', status: 'Menunggu', warna: '#FFF0D1' },
    { nama: 'Sapi PO', status: 'Pending', warna: '#FDE5E5' },
    { nama: 'Kambing Jawa', status: 'Upload Ulang', warna: '#E8EDFF' },
  ];

  const syarat = [
    'Foto hewan minimal 3 sudut pengambilan.',
    'Usia hewan harus memenuhi syarat qurban.',
    'Hewan dalam kondisi sehat dan tidak cacat.',
    'Memiliki Surat Keterangan Kesehatan Hewan (SKKH).',
  ];

  return (
    <div style={{ padding: 25, background: '#F6F8F7', minHeight: '100vh' }}>

      {/* HEADER */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 25,
        flexWrap: 'wrap',
        gap: 15,
      }}>
        <div>
          <h2 style={{ margin: 0, color: '#145331' }}>
            Halo, Peternak!
          </h2>
          <p style={{ color: '#777', marginBottom: 0 }}>
            Selamat datang di Beranda Peternak QURBANKAN.
          </p>
        </div>

        <button
          onClick={onUnggah}
          style={{
            background: '#145331',
            color: 'white',
            border: 'none',
            padding: '12px 20px',
            borderRadius: 8,
            cursor: 'pointer',
          }}
        >
          + Unggah Hewan
        </button>
      </div>

      {/* STATISTIK */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: 18,
        marginBottom: 25,
      }}>
        {statistik.map((item) => (
          <div key={item.label} style={{
            background: 'white',
            padding: 20,
            borderRadius: 12,
            border: '1px solid #eee',
          }}>
            <div style={{
              width: 38,
              height: 38,
              borderRadius: 9,
              background: item.warna,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 20,
              marginBottom: 15,
            }}>
              {item.icon}
            </div>

            <p style={{ color: '#777', margin: 0, fontSize: 13 }}>
              {item.label}
            </p>

            <h2 style={{ margin: '8px 0 0', color: '#145331' }}>
              {item.jumlah}
            </h2>
          </div>
        ))}
      </div>

      {/* KONTEN */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1.3fr 1fr',
        gap: 20,
      }}>

        {/* AKTIVITAS */}
        <div style={{
          background: 'white',
          padding: 22,
          borderRadius: 12,
          border: '1px solid #eee',
        }}>
          <h3 style={{ marginTop: 0 }}>Aktivitas Hewan</h3>
          <p style={{ color: '#888', fontSize: 13 }}>
            Pantau status hewan yang kamu daftarkan.
          </p>

          {aktivitas.map((item) => (
            <div key={item.nama} style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '15px 0',
              borderBottom: '1px solid #eee',
              gap: 10,
            }}>
              <b style={{ fontSize: 14 }}>{item.nama}</b>

              <span style={{
                background: item.warna,
                padding: '6px 12px',
                borderRadius: 20,
                fontSize: 12,
              }}>
                {item.status}
              </span>
            </div>
          ))}
        </div>

        {/* SYARAT KELAYAKAN */}
        <div style={{
          background: 'white',
          padding: 22,
          borderRadius: 12,
          border: '1px solid #eee',
        }}>
          <h3 style={{ marginTop: 0 }}>Syarat Kelayakan Hewan</h3>

          {syarat.map((item, index) => (
            <p key={index} style={{
              fontSize: 13,
              lineHeight: 1.6,
              color: '#555',
              marginBottom: 13,
            }}>
              ✓ {item}
            </p>
          ))}

          <div style={{
            background: '#FFF4D9',
            padding: 13,
            borderRadius: 8,
            color: '#80621C',
            fontSize: 12,
            lineHeight: 1.6,
            marginTop: 20,
          }}>
            <b>Perhatian!</b>
            <br />
            Hewan yang belum memenuhi syarat kelayakan harus diperbaiki
            atau melakukan upload ulang sebelum diajukan ke marketplace.
          </div>
        </div>
      </div>
    </div>
  );
}
