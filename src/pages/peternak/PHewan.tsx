
import { useEffect, useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

export type StatusHewan =
  | 'Tayang'
  | 'Menunggu'
  | 'Pending'
  | 'Upload Ulang'
  | 'Terjual';

export type HasilFoto = {
  foto_ke: number;
  nama_file: string;
  spesies: string;
  spesies_confidence: number;
  kondisi: string | null;
  kondisi_confidence: number | null;
  status: string;
};

export type HasilPrediksi = {
  message: string;
  jumlah_gambar: number;
  hasil_per_foto: HasilFoto[];
  kesimpulan_akhir: {
    spesies: string | null;
    status: string;
    bisa_upload_marketplace: boolean;
    keterangan: string;
  };
};

export type Hewan = {
  id: number;
  nama: string;
  jenis: string;
  kelamin: string;
  usia: string;
  bobot: string;
  lokasi: string;
  harga: string;
  status: StatusHewan;
  keterangan: string;

  ras?: string;
  usiaTahun?: string;
  usiaBulan?: string;
  kondisi?: string;
  foto?: string[];
  check?: boolean[];
  hasilPrediksi?: HasilPrediksi | null;
};

type Props = {
  onUnggah: () => void;
  onPerbaiki: (item: Hewan) => void;
};

export const STORAGE_KEY = 'qurbankan_peternak_hewan';

const NAMA_DUMMY = [
  'Sapi Limousin #1',
  'Kambing #5',
  'Sapi Bali #9',
  'Kambing Etawa #13',
];

export default function PHewan({ onUnggah, onPerbaiki }: Props) {
  const [tab, setTab] = useState('Semua');

  const [hewan, setHewan] = useState<Hewan[]>(() => {
    try {
      const data = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || '[]'
      ) as Hewan[];

      return data.filter(
        (item) => !NAMA_DUMMY.includes(item.nama)
      );
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(hewan));
  }, [hewan]);

  const tabs = [
    'Semua',
    'Tayang',
    'Menunggu',
    'Pending',
    'Upload Ulang',
    'Terjual',
  ];

  const warnaStatus: Record<StatusHewan, string> = {
    Tayang: '#DDF4E5',
    Menunggu: '#E8EDFF',
    Pending: '#FFF0D1',
    'Upload Ulang': '#FDE5E5',
    Terjual: '#EEEEEE',
  };

  const teksStatus: Record<StatusHewan, string> = {
    Tayang: 'Tayang di marketplace',
    Menunggu: 'Menunggu verifikasi',
    Pending: 'Pending (belum layak)',
    'Upload Ulang': 'Perlu upload ulang',
    Terjual: 'Terjual',
  };

  const daftarHewan = hewan.filter(
    (item) => tab === 'Semua' || item.status === tab
  );

  const handleHapus = (item: Hewan) => {
    const konfirmasi = window.confirm(
      `Apakah kamu yakin ingin menghapus ${item.nama}?`
    );

    if (!konfirmasi) return;

    setHewan((prev) =>
      prev.filter((hewanItem) => hewanItem.id !== item.id)
    );

    alert(`${item.nama} berhasil dihapus.`);
  };

  const handleKirim = (item: Hewan) => {
    const konfirmasi = window.confirm(
      `Ajukan ${item.nama} untuk proses verifikasi?`
    );

    if (!konfirmasi) return;

    setHewan((prev) =>
      prev.map((hewanItem) =>
        hewanItem.id === item.id
          ? {
              ...hewanItem,
              status: 'Menunggu',
              keterangan:
                'Hewan diajukan dan menunggu verifikasi Admin.',
            }
          : hewanItem
      )
    );

    alert('Hewan berhasil diajukan untuk verifikasi Admin.');
  };

  const tombolStyle = {
    border: 'none',
    borderRadius: 9,
    padding: '9px 13px',
    fontSize: 11,
    fontWeight: 600,
    cursor: 'pointer',
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#F7F6FC',
        padding: '28px 30px',
        boxSizing: 'border-box',
      }}
    >
      {/* HEADER */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 15,
          marginBottom: 18,
        }}
      >
        <div>
          <h2
            style={{
              margin: 0,
              color: '#145331',
              fontSize: 24,
              fontWeight: 750,
            }}
          >
            Hewan Saya
          </h2>

          <p
            style={{
              color: '#858585',
              fontSize: 12,
              margin: '5px 0 0',
            }}
          >
            Pantau status setiap hewan yang kamu unggah.
          </p>
        </div>

        <button
          onClick={onUnggah}
          style={{
            background: '#145331',
            color: 'white',
            border: 'none',
            padding: '12px 19px',
            borderRadius: 11,
            fontSize: 12,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          + Unggah hewan
        </button>
      </div>

      {/* FILTER STATUS */}
      <div
        style={{
          display: 'flex',
          gap: 8,
          flexWrap: 'wrap',
          marginBottom: 16,
        }}
      >
        {tabs.map((item) => (
          <button
            key={item}
            onClick={() => setTab(item)}
            style={{
              padding: '9px 15px',
              borderRadius: 30,
              border:
                tab === item
                  ? '1px solid #145331'
                  : '1px solid #E5E5EA',
              background: tab === item ? '#145331' : 'white',
              color: tab === item ? 'white' : '#333',
              fontSize: 11,
              fontWeight: 600,
              cursor: 'pointer',
              transition: '0.2s',
            }}
          >
            {item}
          </button>
        ))}
      </div>

      {/* DAFTAR HEWAN */}
      {daftarHewan.length === 0 ? (
        <div
          style={{
            background: 'white',
            padding: 40,
            borderRadius: 14,
            textAlign: 'center',
            color: '#888',
            border: '1px solid #EEEEEE',
          }}
        >
          <ImageIcon size={30} color="#A0AAA4" />

          <p>
            {tab === 'Semua'
              ? 'Belum ada hewan yang diunggah.'
              : `Belum ada hewan dengan status ${tab}.`}
          </p>

          {tab === 'Semua' && (
            <button
              onClick={onUnggah}
              style={{
                ...tombolStyle,
                background: '#145331',
                color: 'white',
                marginTop: 8,
              }}
            >
              + Unggah Hewan
            </button>
          )}
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns:
              'repeat(auto-fill, minmax(245px, 1fr))',
            gap: 14,
            alignItems: 'start',
          }}
        >
          {daftarHewan.map((item) => (
            <div
              key={item.id}
              style={{
                background: 'white',
                borderRadius: 15,
                padding: 11,
                border: '1px solid #EEEEF1',
                boxShadow: '0 2px 5px rgba(0,0,0,0.04)',
                minWidth: 0,
                boxSizing: 'border-box',
              }}
            >
              {/* FOTO HEWAN */}
              <div
                style={{
                  height: 178,
                  width: '100%',
                  background: '#D6E9E0',
                  borderRadius: 11,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  overflow: 'hidden',
                }}
              >
                {item.foto && item.foto.length > 0 ? (
                  <img
                    src={item.foto[0]}
                    alt={item.nama}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                ) : (
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 5,
                      color: '#888',
                    }}
                  >
                    <ImageIcon size={23} strokeWidth={1.8} />
                    <span style={{ fontSize: 11 }}>
                      Belum ada foto
                    </span>
                  </div>
                )}
              </div>

              {/* NAMA DAN STATUS */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: 6,
                  marginTop: 11,
                }}
              >
                <b
                  style={{
                    color: '#17212B',
                    fontSize: 13,
                    fontWeight: 700,
                    lineHeight: 1.4,
                  }}
                >
                  {item.nama}
                </b>

                <span
                  style={{
                    background: warnaStatus[item.status],
                    color: '#34443B',
                    padding: '4px 8px',
                    borderRadius: 20,
                    fontSize: 9,
                    fontWeight: 600,
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                  }}
                >
                  {teksStatus[item.status]}
                </span>
              </div>

              {/* INFORMASI HEWAN */}
              <div
                style={{
                  color: '#777',
                  fontSize: 10,
                  lineHeight: 1.9,
                  marginTop: 4,
                }}
              >
                <div>
                  {item.jenis} • {item.kelamin} • {item.usia} • {item.bobot} kg
                </div>

                {item.ras && <div>Ras: {item.ras}</div>}

                <div>{item.lokasi}</div>
              </div>

              {/* HARGA */}
              <div
                style={{
                  color: '#145331',
                  fontSize: 14,
                  fontWeight: 750,
                  marginTop: 5,
                }}
              >
                Rp {Number(item.harga).toLocaleString('id-ID')}
              </div>

              {/* KETERANGAN */}
              {item.keterangan && (
                <div
                  style={{
                    background: '#FFF2D5',
                    color: '#80642C',
                    padding: '9px 10px',
                    borderRadius: 10,
                    fontSize: 9,
                    lineHeight: 1.6,
                    marginTop: 9,
                  }}
                >
                  {item.keterangan}
                </div>
              )}

              {/* TOMBOL AKSI */}
              <div
                style={{
                  display: 'flex',
                  gap: 7,
                  flexWrap: 'wrap',
                  marginTop: 9,
                }}
              >
                {item.status === 'Pending' && (
                  <>
                    <button
                      onClick={() => onPerbaiki(item)}
                      style={{
                        ...tombolStyle,
                        background: '#145331',
                        color: 'white',
                      }}
                    >
                      Perbaiki
                    </button>

                    <button
                      onClick={() => handleKirim(item)}
                      style={{
                        ...tombolStyle,
                        background: '#D9F5E8',
                        color: '#145331',
                      }}
                    >
                      Kirim ke marketplace
                    </button>

                    <button
                      onClick={() => handleHapus(item)}
                      style={{
                        ...tombolStyle,
                        background: '#FCE5E5',
                        color: '#A33A3A',
                      }}
                    >
                      Hapus
                    </button>
                  </>
                )}

                {item.status === 'Upload Ulang' && (
                  <>
                    <button
                      onClick={() => onPerbaiki(item)}
                      style={{
                        ...tombolStyle,
                        background: '#145331',
                        color: 'white',
                      }}
                    >
                      Perbaiki & upload ulang
                    </button>

                    <button
                      onClick={() => handleHapus(item)}
                      style={{
                        ...tombolStyle,
                        background: '#FCE5E5',
                        color: '#A33A3A',
                      }}
                    >
                      Hapus
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}