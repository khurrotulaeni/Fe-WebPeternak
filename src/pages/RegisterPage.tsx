import { useState, type ChangeEvent, type FormEvent } from 'react';

import AuthLayout, { Field } from '../components/auth/AuthLayout';
import { authStyles } from '../components/auth/authStyles';
import { register, type User } from '../services/auth';

type RegisterPageProps = {
  onRegistered: (user: User) => void;
  onLogin: () => void;
};

export default function RegisterPage({ onRegistered, onLogin }: RegisterPageProps) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const set = (field: keyof typeof form) => (e: ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  // Aturan di sini mengikuti RegisterDto di backend.
  const validate = () => {
    if (form.name.trim().length < 2) return 'Nama minimal 2 karakter.';
    if (form.phone.trim() && !/^\+?[0-9\s\-()]+$/.test(form.phone.trim())) {
      return 'Nomor telepon tidak valid.';
    }
    if (form.password.length < 6) return 'Kata sandi minimal 6 karakter.';
    if (form.password !== form.confirmPassword) return 'Konfirmasi kata sandi tidak cocok.';
    return '';
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const invalid = validate();
    setError(invalid);
    if (invalid) return;

    setLoading(true);

    try {
      onRegistered(
        await register({
          name: form.name.trim(),
          email: form.email.trim(),
          password: form.password,
          confirmPassword: form.confirmPassword,
          // Telepon opsional: string kosong ditolak BE, jadi jangan dikirim.
          phone: form.phone.trim() || undefined,
        })
      );
    } catch (err) {
      setError((err as Error).message);
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <form onSubmit={handleSubmit}>
        <h1 className="text-2xl font-bold">Daftar Akun</h1>
        <p style={{ color: '#777' }}>Langkah 1 dari 2: buat akun, lalu ajukan diri sebagai peternak.</p>

        <Field label="Nama Lengkap" required minLength={2} autoComplete="name"
          value={form.name} onChange={set('name')} />
        <Field label="Email" type="email" required maxLength={70} autoComplete="email"
          value={form.email} onChange={set('email')} />
        <Field label="Nomor Telepon (opsional)" type="tel" maxLength={25} autoComplete="tel"
          value={form.phone} onChange={set('phone')} />
        <Field label="Kata Sandi" type="password" required minLength={6} maxLength={255} autoComplete="new-password"
          value={form.password} onChange={set('password')} />
        <Field label="Konfirmasi Kata Sandi" type="password" required autoComplete="new-password"
          value={form.confirmPassword} onChange={set('confirmPassword')} />

        {error && <p role="alert" style={{ color: 'red', fontSize: 13 }}>{error}</p>}

        <button type="submit" disabled={loading} style={authStyles.primary}>
          {loading ? 'Memproses...' : 'Daftar'}
        </button>

        <p style={{ fontSize: 13, textAlign: 'center', marginTop: 18 }}>
          Sudah punya akun?{' '}
          <button type="button" style={authStyles.link} onClick={onLogin}>Masuk</button>
        </p>
      </form>
    </AuthLayout>
  );
}