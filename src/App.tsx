
import { useState } from 'react';

import AdminLayout from './components/layout/AdminLayout';
import DashboardPage from './pages/DashboardPage';
import PesananPage from './pages/PesananPage';
import PengirimanPage from './pages/PengirimanPage';
import PembayaranPage from './pages/PembayaranPage';
import PemantauanPage from './pages/PemantauanKesehatanPage';
import PeternakPage from './pages/PeternakPage';
import HewanPage from './pages/HewanPage';
import PengaduanPage from './pages/PengaduanPage';
import LoginPage from './pages/LoginPage';

import PDashboard from './pages/peternak/PDashboard';
import PHewan, { type Hewan } from './pages/peternak/PHewan';
import PUnggah from './pages/peternak/PUnggah';

function App() {
  const [activePage, setActivePage] = useState(() => {
    return localStorage.getItem('qurbankan_active_page') || 'dashboard';
  });

  const [userRole, setUserRole] = useState<'admin' | 'peternak' | null>(() => {
    const savedRole = localStorage.getItem('qurbankan_user_role');

    if (savedRole === 'admin' || savedRole === 'peternak') {
      return savedRole;
    }

    return null;
  });

  // Menyimpan data hewan yang sedang diperbaiki
  const [hewanDiedit, setHewanDiedit] = useState<Hewan | null>(null);

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem('qurbankan_user_role');
    localStorage.removeItem('qurbankan_active_page');

    setUserRole(null);
    setActivePage('dashboard');
    setHewanDiedit(null);
  };

  // NAVIGASI
  const handleNavigate = (page: string) => {
    localStorage.setItem('qurbankan_active_page', page);
    setActivePage(page);
  };

  // LOGIN
  if (!userRole) {
    return (
      <LoginPage
        onLogin={(role) => {
          localStorage.setItem('qurbankan_user_role', role);
          setUserRole(role);
        }}
      />
    );
  }

  // HALAMAN PETERNAK
  if (userRole === 'peternak') {
    return (
      <div style={{ minHeight: '100vh', background: '#F6F8F7' }}>
        <header
          style={{
            background: '#145331',
            color: 'white',
            padding: '18px 30px',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 15,
            }}
          >
            <div>
              <h2 style={{ margin: 0 }}>QURBANKAN</h2>
              <small>Portal Peternak</small>
            </div>

            <button onClick={handleLogout}>
              Keluar
            </button>
          </div>

          <nav
            style={{
              display: 'flex',
              gap: 10,
              marginTop: 20,
              flexWrap: 'wrap',
            }}
          >
            {[
              ['dashboard', 'Beranda'],
              ['hewan', 'Hewan Saya'],
              ['unggah', 'Unggah Hewan'],
            ].map(([id, nama]) => (
              <button
                key={id}
                onClick={() => {
                  if (id === 'unggah') {
                    setHewanDiedit(null);
                  }

                  handleNavigate(id);
                }}
                style={{
                  padding: '10px 18px',
                  border: 'none',
                  borderRadius: 7,
                  cursor: 'pointer',
                  background: activePage === id ? 'white' : '#286443',
                  color: activePage === id ? '#145331' : 'white',
                }}
              >
                {nama}
              </button>
            ))}
          </nav>
        </header>

        <main style={{ padding: 25 }}>
          {/* BERANDA */}
          {activePage === 'dashboard' && (
            <PDashboard
              onUnggah={() => {
                setHewanDiedit(null);
                handleNavigate('unggah');
              }}
            />
          )}

          {/* HEWAN SAYA */}
          {activePage === 'hewan' && (
            <PHewan
              onUnggah={() => {
                setHewanDiedit(null);
                handleNavigate('unggah');
              }}
              onPerbaiki={(item) => {
                setHewanDiedit(item);
                handleNavigate('unggah');
              }}
            />
          )}

          {/* UNGGAH / PERBAIKI HEWAN */}
          {activePage === 'unggah' && (
            <PUnggah
              data={hewanDiedit}
              onSelesai={() => {
                setHewanDiedit(null);
                handleNavigate('hewan');
              }}
            />
          )}
        </main>
      </div>
    );
  }

  // HALAMAN ADMIN
  return (
    <AdminLayout
      activePage={activePage}
      onNavigate={handleNavigate}
      onLogout={handleLogout}
    >
      {activePage === 'dashboard' && <DashboardPage />}
      {activePage === 'pesanan' && <PesananPage />}
      {activePage === 'pengiriman' && <PengirimanPage />}
      {activePage === 'pembayaran' && <PembayaranPage />}
      {activePage === 'scan' && <PemantauanPage />}
      {activePage === 'peternak' && <PeternakPage />}
      {activePage === 'hewan' && <HewanPage />}
      {activePage === 'pengaduan' && <PengaduanPage />}
    </AdminLayout>
  );
}

export default App;