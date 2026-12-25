import { useEffect, useState } from 'react';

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
import RegisterPage from './pages/RegisterPage';
import DaftarMitraPage from './pages/DaftarMitraPage';
import { clearToken, getToken, SESSION_EXPIRED_EVENT } from './services/api';
import { getMe, type User } from './services/auth';

import PDashboard from './pages/peternak/PDashboard';
import PHewan from './pages/peternak/PHewan';
import PUnggah from './pages/peternak/PUnggah';

function App() {
  // Status halaman autentikasi
  const [authPage, setAuthPage] = useState<'login' | 'register'>('login');

  // Data pengguna selalu diambil dari BE, bukan disimpan di localStorage
  const [user, setUser] = useState<User | null>(null);
  const [checking, setChecking] = useState(() => getToken() !== null);

  // Halaman aktif
  const [activePage, setActivePage] = useState('dashboard');

  // Pulihkan sesi saat halaman dimuat ulang
  useEffect(() => {
    if (getToken()) {
      getMe()
        .then(setUser)
        .catch(() => setUser(null))
        .finally(() => setChecking(false));
    }

    const handleExpired = () => {
      setUser(null);
      setAuthPage('login');
    };

    window.addEventListener(SESSION_EXPIRED_EVENT, handleExpired);
    return () => window.removeEventListener(SESSION_EXPIRED_EVENT, handleExpired);
  }, []);

  // Logout
  const handleLogout = () => {
    clearToken();
    setUser(null);
    setActivePage('dashboard');
    setAuthPage('login');
  };

  // Navigasi halaman
  const handleNavigate = (page: string) => {
    setActivePage(page);
  };

  if (checking) {
    return <p style={{ padding: 30 }}>Memuat...</p>;
  }

  // LOGIN DAN REGISTER
  if (!user) {
    if (authPage === 'register') {
      return (
        <RegisterPage
          onRegistered={() => {
            // Setelah daftar, pengguna diarahkan untuk login
            clearToken();
            window.alert('Akun berhasil dibuat. Silakan masuk.');
            setAuthPage('login');
          }}
          onLogin={() => setAuthPage('login')}
        />
      );
    }

    return (
      <LoginPage
        onRegister={() => setAuthPage('register')}
        onLogin={(loggedIn) => {
          setUser(loggedIn);
          setActivePage('dashboard');
        }}
      />
    );
  }

  // AKUN YANG BELUM MENJADI PETERNAK
  if (user.role === 'customer') {
    return (
      <DaftarMitraPage
        user={user}
        onUserChange={setUser}
        onLogout={handleLogout}
      />
    );
  }

  // HALAMAN PETERNAK
  if (user.role === 'farmer') {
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
                onClick={() => handleNavigate(id)}
                style={{
                  padding: '10px 18px',
                  border: 'none',
                  borderRadius: 7,
                  cursor: 'pointer',
                  background:
                    activePage === id ? 'white' : '#286443',
                  color:
                    activePage === id ? '#145331' : 'white',
                }}
              >
                {nama}
              </button>
            ))}
          </nav>
        </header>

        <main style={{ padding: 25 }}>
          {activePage === 'dashboard' && (
            <PDashboard
              onUnggah={() => handleNavigate('unggah')}
            />
          )}

          {activePage === 'hewan' && (
            <PHewan
              onUnggah={() => handleNavigate('unggah')}
            />
          )}

          {activePage === 'unggah' && <PUnggah />}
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