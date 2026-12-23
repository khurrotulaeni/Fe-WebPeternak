
import { useState } from 'react';

type Props = {
  onUnggah: () => void;
};

export default function PHewan({ onUnggah }: Props) {
  const [tab, setTab] = useState('Semua');

  const tabs = [
    'Semua',
    'Tayang',
    'Menunggu',
    'Pending',
    'Upload Ulang',
    'Terjual',
  ];

  const hewan = [
    {
      nama: 'Sapi Limousin',
      jenis: 'Sapi',
      kelamin: 'Jantan',
      usia: '2 tahun',
      bobot: '450 kg',
      lokasi: 'Brebes, Jawa Tengah',
      harga: 'Rp25.000.000',
      status: 'Tayang',
    },
    {
      nama: 'Kambing Etawa',
      jenis: 'Kambing',
      kelamin: 'Jantan',
      usia: '1 tahun',
      bobot: '65 kg',
      lokasi: 'Tegal, Jawa Tengah',
      harga: 'Rp4.500.000',
      status: 'Menunggu',
    },
    {
      nama: 'Sapi PO',
      jenis: 'Sapi',
      kelamin: 'Betina',
      usia: '1 tahun',
      bobot: '280 kg',
      lokasi: 'Brebes, Jawa Tengah',
      harga: 'Rp15.000.000',
      status: 'Pending',
    },
    {
      nama: 'Kambing Jawa',
      jenis: 'Kambing',
      kelamin: 'Jantan',
      usia: '8 bulan',
      bobot: '35 kg',
      lokasi: 'Tegal, Jawa Tengah',
      harga: 'Rp2.500.000',
      status: 'Upload Ulang',
    },
  ];

  const warnaStatus: Record<string, string> = {
    Tayang: '#DDF4E5',
    Menunggu: '#FFF0D1',
    Pending: '#FDE5E5',
    'Upload Ulang': '#E8EDFF',
    Terjual: '#EEEEEE',
  };

  const daftarHewan = hewan.filter(
    (item) => tab === 'Semua' || item.status === tab
  );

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
          <h2 style={{ margin: 0, color: '#145331' }}>Hewan Saya</h2>
          <p style={{ color: '#777', marginBottom: 0 }}>
            Kelola dan pantau status hewan ternak milikmu.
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

      {/* FILTER STATUS */}
      <div style={{
        display: 'flex',
        gap: 10,
        flexWrap: 'wrap',
        marginBottom: 22,
      }}>
        {tabs.map((item) => (
          <button
            key={item}
            onClick={() => setTab(item)}
            style={{
              padding: '9px 16px',
              borderRadius: 8,
              border: '1px solid #ddd',
              background: tab === item ? '#145331' : 'white',
              color: tab === item ? 'white' : '#555',
              cursor: 'pointer',
            }}
          >
            {item}
          </button>
        ))}
      </div>

      {/* DAFTAR HEWAN */}
      {daftarHewan.length === 0 ? (
        <div style={{
          background: 'white',
          padding: 35,
          borderRadius: 12,
          textAlign: 'center',
          color: '#777',
        }}>
          Belum ada hewan pada kategori ini.
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: 20,
        }}>
          {daftarHewan.map((item) => (
            <div key={item.nama} style={{
              background: 'white',
              borderRadius: 12,
              overflow: 'hidden',
              border: '1px solid #eee',
            }}>
              {/* FOTO */}
              <div style={{
                height: 170,
                background: '#E9EFEB',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                color: '#888',
              }}>
                Foto Hewan
              </div>

              <div style={{ padding: 18 }}>
                {/* NAMA DAN STATUS */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 8,
                }}>
                  <b style={{ color: '#145331' }}>{item.nama}</b>

                  <span style={{
                    background: warnaStatus[item.status],
                    padding: '5px 9px',
                    borderRadius: 20,
                    fontSize: 11,
                    whiteSpace: 'nowrap',
                  }}>
                    {item.status}
                  </span>
                </div>

                {/* INFORMASI HEWAN */}
                <div style={{
                  color: '#777',
                  fontSize: 13,
                  lineHeight: 1.8,
                  marginTop: 12,
                }}>
                  <div>{item.jenis} • {item.kelamin}</div>
                  <div>Usia: {item.usia}</div>
                  <div>Bobot: {item.bobot}</div>
                  <div>Lokasi: {item.lokasi}</div>
                </div>

                <h3 style={{
                  color: '#145331',
                  marginBottom: 15,
                }}>
                  {item.harga}
                </h3>

                {/* TOMBOL */}
                <div style={{
                  display: 'flex',
                  gap: 8,
                  flexWrap: 'wrap',
                }}>
                  {(item.status === 'Pending' ||
                    item.status === 'Upload Ulang') && (
                    <button className="btn dk sm">
                      Perbaiki
                    </button>
                  )}

                  {item.status === 'Pending' && (
                    <button className="btn mt sm">
                      Kirim ke Marketplace
                    </button>
                  )}

                  {(item.status === 'Pending' ||
                    item.status === 'Upload Ulang') && (
                    <button className="btn bad sm">
                      Hapus
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
