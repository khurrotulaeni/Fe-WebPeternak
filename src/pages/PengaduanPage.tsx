
import { useState } from 'react';

import PengaduanDetail, {
  type PengaduanData,
} from '../crud/pengaduan/PengaduanDetail';

import PengaduanForm from '../crud/pengaduan/PengaduanForm';

const STORAGE_KEY = 'qurbankan_pengaduan';

export default function PengaduanPage() {
  const [data, setData] = useState<PengaduanData[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) as PengaduanData[] : [];
    } catch {
      return [];
    }
  });

  const [tab, setTab] = useState('Terbuka');
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [detailData, setDetailData] = useState<PengaduanData | null>(null);
  const [formData, setFormData] = useState<PengaduanData | null>(null);

  const filtered = data.filter((item) => item.status === tab);

  const updateStatus = (status: string) => {
    if (!formData) return;

    const updatedData = data.map((item) =>
      item.id === formData.id ? { ...item, status } : item
    );

    setData(updatedData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedData));
    setFormData(null);
  };

  return (
    <div style={{ color: '#26352d' }}>
      {/* HEADER */}
      <div style={{ marginBottom: 22 }}>
        <h2 style={{ fontSize: 23, margin: '0 0 6px' }}>
          Pengaduan
        </h2>
        <p style={{ fontSize: 13, color: '#89938d', margin: 0 }}>
          Tinjau laporan dan pantau percakapan pelanggan.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1.1fr 1fr',
        gap: 20,
        alignItems: 'start'
      }}>

        {/* DAFTAR LAPORAN */}
        <div style={{
          background: '#fff',
          border: '1px solid #e9eeea',
          borderRadius: 12,
          padding: 20
        }}>
          <h3 style={{ fontSize: 16, margin: '0 0 18px' }}>
            Daftar Laporan
          </h3>

          <div style={{
            display: 'flex',
            gap: 15,
            borderBottom: '1px solid #edf0ed',
            marginBottom: 8
          }}>
            {['Terbuka', 'Ditinjau', 'Selesai'].map((item) => (
              <button
                key={item}
                onClick={() => setTab(item)}
                style={{
                  padding: '10px 5px',
                  border: 'none',
                  borderBottom: tab === item
                    ? '2px solid #145331'
                    : '2px solid transparent',
                  background: 'none',
                  color: tab === item ? '#145331' : '#89938d',
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontSize: 12
                }}
              >
                {item}
              </button>
            ))}
          </div>

          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedId(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: 13,
                borderBottom: '1px solid #f0f2f0',
                cursor: 'pointer',
                background: selectedId === item.id
                  ? '#f5f8f6'
                  : '#fff'
              }}
            >
              <div style={{
                width: 38,
                height: 38,
                borderRadius: '50%',
                background: '#e8f1eb',
                color: '#145331',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                flexShrink: 0
              }}>
                {item.pelapor.charAt(0)}
              </div>

              <div style={{ flex: 1 }}>
                <b style={{ fontSize: 13 }}>{item.pelapor}</b>
                <p style={{
                  fontSize: 12,
                  color: '#68766d',
                  margin: '4px 0'
                }}>
                  {item.jenis}
                </p>
                <small style={{ fontSize: 11, color: '#9aa39d' }}>
                  Dilaporkan: {item.dilaporkan}
                </small>
              </div>

              <span style={{
                fontSize: 10,
                padding: '5px 9px',
                borderRadius: 20,
                background: item.status === 'Terbuka'
                  ? '#fff2df'
                  : item.status === 'Ditinjau'
                    ? '#e8f1ff'
                    : '#e6f4eb',
                color: item.status === 'Terbuka'
                  ? '#b7791f'
                  : item.status === 'Ditinjau'
                    ? '#3973b9'
                    : '#24804a'
              }}>
                {item.status}
              </span>
            </div>
          ))}

          {filtered.length === 0 && (
            <p style={{
              textAlign: 'center',
              color: '#999',
              fontSize: 13,
              padding: 20
            }}>
              {data.length === 0
                ? 'Belum ada laporan pengaduan.'
                : 'Tidak ada laporan pada kategori ini.'}
            </p>
          )}
        </div>

        {/* DETAIL LAPORAN */}
        <div style={{
          background: '#fff',
          border: '1px solid #e9eeea',
          borderRadius: 12,
          padding: 20,
          minHeight: 250
        }}>
          <h3 style={{ fontSize: 16, margin: '0 0 18px' }}>
            Detail Laporan
          </h3>

          <div style={{
            textAlign: 'center',
            color: '#999',
            fontSize: 13,
            padding: 30
          }}>
            {selectedId === null
              ? 'Pilih laporan untuk melihat detail pengaduan.'
              : 'Klik tombol detail untuk melihat percakapan.'}
          </div>

          {selectedId !== null && (
            <button
              onClick={() => {
                const selected = data.find(
                  (item) => item.id === selectedId
                );
                if (selected) setDetailData(selected);
              }}
              style={{
                border: 'none',
                background: '#145331',
                color: '#fff',
                padding: '9px 14px',
                borderRadius: 7,
                cursor: 'pointer',
                fontSize: 12
              }}
            >
              Lihat Detail
            </button>
          )}

          {selectedId !== null && (
            <button
              onClick={() => {
                const selected = data.find(
                  (item) => item.id === selectedId
                );
                if (selected) setFormData(selected);
              }}
              style={{
                border: 'none',
                background: '#f0edfc',
                color: '#6553a3',
                padding: '9px 14px',
                borderRadius: 7,
                cursor: 'pointer',
                fontSize: 12,
                marginLeft: 8
              }}
            >
              Ubah Status
            </button>
          )}
        </div>
      </div>

      {/* MODAL DETAIL */}
      {detailData && (
        <PengaduanDetail
          data={detailData}
          onClose={() => setDetailData(null)}
        />
      )}

      {/* MODAL UBAH STATUS */}
      {formData && (
        <PengaduanForm
          status={formData.status}
          onSubmit={updateStatus}
          onClose={() => setFormData(null)}
        />
      )}
    </div>
  );
}
