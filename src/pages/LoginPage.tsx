import { useState, type FormEvent } from 'react';

import AuthLayout, { Field } from '../components/auth/AuthLayout';
import { authStyles } from '../components/auth/authStyles';
import { login, type User } from '../services/auth';

type LoginPageProps = {
  onLogin: (user: User) => void;
  onRegister: () => void;
};

export default function LoginPage({ onLogin, onRegister }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      onLogin(await login(email.trim(), password));
    } catch (err) {
      setError((err as Error).message);
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <form onSubmit={handleLogin}>
        <h1 className="text-2xl font-bold">Masuk</h1>
        <p style={{ color: '#777' }}>Masuk dengan akun QURBANKAN.</p>

        <Field label="Email" type="email" required autoComplete="email"
          value={email} onChange={(e) => setEmail(e.target.value)} />
        <Field label="Kata Sandi" type="password" required minLength={6} autoComplete="current-password"
          value={password} onChange={(e) => setPassword(e.target.value)} />

        {error && <p role="alert" style={{ color: 'red', fontSize: 13 }}>{error}</p>}

        <button type="submit" disabled={loading} style={authStyles.primary}>
          {loading ? 'Memproses...' : 'Masuk'}
        </button>

        <p style={{ fontSize: 13, textAlign: 'center', marginTop: 18 }}>
          Belum punya akun peternak?{' '}
          <button type="button" style={authStyles.link} onClick={onRegister}>Daftar</button>
        </p>
      </form>
    </AuthLayout>
  );
}