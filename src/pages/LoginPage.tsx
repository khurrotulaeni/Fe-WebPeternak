
import { useState } from 'react';

type LoginPageProps = {
  onLogin: (role: 'admin' | 'peternak') => void;
};

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [role, setRole] = useState<'admin' | 'peternak'>('admin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.includes('@') || password.length < 8) {
      setError('Email atau kata sandi tidak valid.');
      return;
    }

    onLogin(role);
  };

  const styles = {
    container: {
      minHeight: '100vh',
      display: 'flex',
      background: '#F6F8F7',
    } as React.CSSProperties,
    left: {
      width: '50%',
      background: '#145331',
      color: 'white',
      padding: '70px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
    } as React.CSSProperties,
    right: {
      width: '50%',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '30px',
    } as React.CSSProperties,
    card: {
      width: '100%',
      maxWidth: '420px',
      background: 'white',
      padding: '35px',
      borderRadius: '14px',
      boxShadow: '0 4px 20px #00000010',
    } as React.CSSProperties,
    input: {
      width: '100%',
      padding: '12px',
      border: '1px solid #ddd',
      borderRadius: '8px',
      boxSizing: 'border-box',
      marginTop: '8px',
    } as React.CSSProperties,
    button: {
      flex: 1,
      padding: '12px',
      border: '1px solid #ddd',
      borderRadius: '8px',
      cursor: 'pointer',
    } as React.CSSProperties,
  };

  return (
    <div style={styles.container}>
      <div style={styles.left}>
        <h2>QURBANKAN</h2>

        <h1 style={{ fontSize: '42px', lineHeight: 1.3 }}>
          {role === 'admin'
            ? 'Pusat Pengelolaan Marketplace Hewan Qurban'
            : 'Jual Hewan Qurban Terbaikmu'}
        </h1>

        <p>
          {role === 'admin'
            ? 'Pantau transaksi, verifikasi peternak, dan kelola marketplace.'
            : 'Unggah foto dan data hewan, serta pantau kelayakan hewanmu.'}
        </p>
      </div>

      <div style={styles.right}>
        <form style={styles.card} onSubmit={handleLogin}>
          <h1>Masuk</h1>
          <p style={{ color: '#777' }}>
            Pilih peran untuk masuk ke QURBANKAN.
          </p>

          <div style={{ display: 'flex', gap: '10px', marginBottom: '25px' }}>
            {(['admin', 'peternak'] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setRole(item);
                  setError('');
                }}
                style={{
                  ...styles.button,
                  background: role === item ? '#145331' : 'white',
                  color: role === item ? 'white' : '#333',
                }}
              >
                {item === 'admin' ? 'Admin Pengelola' : 'Peternak'}
              </button>
            ))}
          </div>

          <label>Email</label>
          <input
            style={styles.input}
            type="email"
            placeholder="Masukkan email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label style={{ display: 'block', marginTop: '18px' }}>
            Kata Sandi
          </label>
          <input
            style={styles.input}
            type="password"
            placeholder="Masukkan kata sandi"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && (
            <p style={{ color: 'red', fontSize: '13px' }}>{error}</p>
          )}

          <button
            type="submit"
            style={{
              width: '100%',
              padding: '13px',
              marginTop: '25px',
              background: '#145331',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
            }}
          >
            Masuk sebagai {role === 'admin' ? 'Admin' : 'Peternak'}
          </button>
        </form>
      </div>
    </div>
  );
}
