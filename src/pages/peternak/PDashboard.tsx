
import { useEffect, useState } from 'react';
import type { Hewan } from './PHewan';

type Props = {
  onUnggah: () => void;
};

const STORAGE_KEY = 'qurbankan_peternak_hewan';

export default function PDashboard({ onUnggah }: Props) {
  const [hewan, setHewan] = useState<Hewan[]>(() => {
    try {
      return JSON.parse(
        localStorage.getItem(STORAGE_KEY) || '[]'
      );
    } catch {
      return [];
    }
  });

  // Membaca perubahan data hewan
  useEffect(() => {
    const bacaData = () => {
      try {
        const data = JSON.parse(
          localStorage.getItem(STORAGE_KEY) || '[]'
        );

        setHewan(data);
      } catch {
        setHewan([]);
      }
    };

    bacaData();

    // Memperbarui data jika localStorage berubah dari tab lain
    window.addEventListener('storage', bacaData);

    // Memperbarui data saat kembali ke halaman dashboard
    window.addEventListener('focus', bacaData);

    return () => {
      window.removeEventListener('storage', bacaData);
      window.removeEventListener('focus', bacaData);
    };
  }, []);

  // Menghitung statistik berdasarkan status hewan
  const statistik = [
    {
      label: 'Hewan Tayang',
      jumlah: hewan.filter((item) => item.status === 'Tayang').length,
      warna: '#E5F5EB',
      icon: '✓',
    },
    {
      label: 'Menunggu Verifikasi',
      jumlah: hewan.filter((item) => item.status === 'Menunggu').length,
      warna: '#FFF4D9',
      icon: '◷',
    },
    {
      label: 'Pending',
      jumlah: hewan.filter((item) => item.status === 'Pending').length,
      warna: '#FDECEC',
      icon: '!',
    },
    {
      label: 'Upload Ulang',
      jumlah: hewan.filter((item) => item.status === 'Upload Ulang').length,
      warna: '#EAF0FF',
      icon: '↻',
    },
  ];

  // Menampilkan maksimal 4 aktivitas hewan terbaru
  const aktivitas = [...hewan].reverse().slice(0, 4);

  const warnaStatus: Record<string, string> = {
    Tayang: '#DDF4E5',
    Menunggu: '#FFF0D1',
    Pending: '#FDE5E5',
    'Upload Ulang': '#E8EDFF',
    Terjual: '#EEEEEE',
  };

  const teksStatus: Record<string, string> = {
    Tayang: 'Tayang di marketplace',
    Menunggu: 'Menunggu verifikasi',
    Pending: 'Pending',
    'Upload Ulang': 'Upload ulang',
    Terjual: 'Terjual',
  };

  const syarat = [
    'Foto hewan minimal 3 sudut pengambilan.',
    'Usia hewan harus memenuhi syarat qurban.',
    'Hewan dalam kondisi sehat dan tidak cacat.',
    'Memiliki Surat Keterangan Kesehatan Hewan (SKKH).',
  ];

  return (
    <div
      style={{
        padding: 25,
        background: '#F6F8F7',
        minHeight: '100vh',
      }}
    >
      {/* HEADER */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 25,
          flexWrap: 'wrap',
          gap: 15,
        }}
      >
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
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: 18,
          marginBottom: 25,
        }}
      >
        {statistik.map((item) => (
          <div
            key={item.label}
            style={{
              background: 'white',
              padding: 20,
              borderRadius: 12,
              border: '1px solid #eee',
            }}
          >
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 9,
                background: item.warna,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 20,
                marginBottom: 15,
              }}
            >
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
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.3fr 1fr',
          gap: 20,
        }}
      >
        {/* AKTIVITAS HEWAN */}
        <div
          style={{
            background: 'white',
            padding: 22,
            borderRadius: 12,
            border: '1px solid #eee',
          }}
        >
          <h3 style={{ marginTop: 0 }}>Aktivitas Hewan</h3>

          <p style={{ color: '#888', fontSize: 13 }}>
            Pantau status hewan yang kamu daftarkan.
          </p>

          {aktivitas.length === 0 ? (
            <div
              style={{
                textAlign: 'center',
                padding: '35px 10px',
                color: '#999',
                fontSize: 13,
              }}
            >
              <p>Belum ada aktivitas hewan.</p>

              <button
                onClick={onUnggah}
                style={{
                  background: '#145331',
                  color: 'white',
                  border: 'none',
                  padding: '10px 16px',
                  borderRadius: 8,
                  cursor: 'pointer',
                  fontSize: 12,
                }}
              >
                + Unggah Hewan
              </button>
            </div>
          ) : (
            aktivitas.map((item) => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '15px 0',
                  borderBottom: '1px solid #eee',
                  gap: 10,
                }}
              >
                <div>
                  <b style={{ fontSize: 14 }}>
                    {item.nama}
                  </b>

                  <p
                    style={{
                      fontSize: 11,
                      color: '#888',
                      margin: '4px 0 0',
                    }}
                  >
                    {item.jenis} • {item.kelamin}
                  </p>
                </div>

                <span
                  style={{
                    background: warnaStatus[item.status] || '#EEEEEE',
                    padding: '6px 12px',
                    borderRadius: 20,
                    fontSize: 11,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {teksStatus[item.status] || item.status}
                </span>
              </div>
            ))
          )}
        </div>

        {/* SYARAT KELAYAKAN */}
        <div
          style={{
            background: 'white',
            padding: 22,
            borderRadius: 12,
            border: '1px solid #eee',
          }}
        >
          <h3 style={{ marginTop: 0 }}>
            Syarat Kelayakan Hewan
          </h3>

          {syarat.map((item, index) => (
            <p
              key={index}
              style={{
                fontSize: 13,
                lineHeight: 1.6,
                color: '#555',
                marginBottom: 13,
              }}
            >
              ✓ {item}
            </p>
          ))}

          <div
            style={{
              background: '#FFF4D9',
              padding: 13,
              borderRadius: 8,
              color: '#80621C',
              fontSize: 12,
              lineHeight: 1.6,
              marginTop: 20,
            }}
          >
            <b>Perhatian!</b>
            <p style={{ marginBottom: 0 }}>
              Hewan yang belum memenuhi syarat kelayakan harus
              diperbaiki atau melakukan upload ulang sebelum
              diajukan ke marketplace.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
