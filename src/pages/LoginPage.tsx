
import { useState, type FormEvent } from 'react';

import AuthLayout from '../components/auth/AuthLayout';
import { login, type User } from '../services/auth';

import {
  Mail,
  LockKeyhole,
  ArrowRight,
  ShieldCheck,
  Eye,
  EyeOff,
  Leaf,
  Sparkles,
} from 'lucide-react';

type LoginPageProps = {
  onLogin: (user: User) => void;
  onRegister: () => void;
};

export default function LoginPage({ onLogin, onRegister }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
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
      <form
        onSubmit={handleLogin}
        className="relative animate-[fadeIn_0.7s_ease-out_both]"
      >
        {/* Dekorasi Header */}
        <div className="mb-8">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#145331] text-white shadow-md shadow-green-900/20">
                <Leaf size={21} />
              </div>

              <div>
                <p className="text-sm font-extrabold tracking-[0.12em] text-[#145331]">
                  QURBANKAN
                </p>
                <p className="text-[9px] font-semibold tracking-[0.18em] text-gray-400">
                  LIVESTOCK MARKETPLACE
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 rounded-full bg-lime-50 px-3 py-1.5 text-[10px] font-semibold text-[#145331]">
              <Sparkles size={12} />
              WELCOME
            </div>
          </div>

          <div className="mb-4 h-1 w-12 rounded-full bg-lime-500" />

          <h1 className="text-[30px] font-extrabold tracking-tight text-[#173D29]">
            Selamat Datang
            <span className="text-lime-600">!</span>
          </h1>

          <p className="mt-2 max-w-sm text-sm leading-relaxed text-gray-500">
            Senang bertemu kembali. Masuk ke akun Anda dan lanjutkan
            aktivitas di QURBANKAN.
          </p>
        </div>

        {/* Email */}
        <div className="mb-5">
          <label
            htmlFor="login-email"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            Alamat Email
          </label>

          <div className="group relative">
            <Mail
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition-colors group-focus-within:text-[#145331]"
            />

            <input
              id="login-email"
              type="email"
              placeholder="nama@email.com"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-[#FAFCFA] py-3.5 pl-12 pr-4 text-sm text-gray-700 outline-none transition-all duration-300 placeholder:text-gray-400 hover:border-gray-300 focus:border-[#145331] focus:bg-white focus:ring-4 focus:ring-[#145331]/10"
            />
          </div>
        </div>

        {/* Password */}
        <div className="mb-5">
          <label
            htmlFor="login-password"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            Kata Sandi
          </label>

          <div className="group relative">
            <LockKeyhole
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition-colors group-focus-within:text-[#145331]"
            />

            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Masukkan kata sandi"
              required
              minLength={6}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-[#FAFCFA] py-3.5 pl-12 pr-12 text-sm text-gray-700 outline-none transition-all duration-300 placeholder:text-gray-400 hover:border-gray-300 focus:border-[#145331] focus:bg-white focus:ring-4 focus:ring-[#145331]/10"
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={
                showPassword
                  ? 'Sembunyikan kata sandi'
                  : 'Tampilkan kata sandi'
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-md p-1 text-gray-400 transition-all hover:bg-green-50 hover:text-[#145331]"
            >
              {showPassword ? (
                <EyeOff size={19} />
              ) : (
                <Eye size={19} />
              )}
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div
            role="alert"
            className="mb-5 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-600"
          >
            <span className="font-bold">!</span>
            <span>{error}</span>
          </div>
        )}

        {/* Tombol Login */}
        <button
          type="submit"
          disabled={loading}
          className="group relative mt-3 flex w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-[#145331] to-[#207343] px-5 py-4 text-sm font-bold text-white shadow-lg shadow-green-900/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-[#0B3D20] hover:to-[#145331] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span className="relative z-10">
            {loading ? 'Memproses...' : 'Masuk ke Akun'}
          </span>

          {!loading && (
            <ArrowRight
              size={18}
              className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
            />
          )}
        </button>

        {/* Register */}
        <div className="mt-7 text-center">
          <p className="text-sm text-gray-500">
            Belum punya akun peternak?
          </p>

          <button
            type="button"
            onClick={onRegister}
            className="mt-2 text-sm font-bold text-[#145331] transition-all hover:text-lime-700 hover:underline"
          >
            Daftar akun peternak
            <ArrowRight size={14} className="ml-1 inline" />
          </button>
        </div>

        {/* Footer */}
        <div className="mt-8 border-t border-gray-100 pt-5">
          <div className="flex items-center justify-center gap-2">
            <ShieldCheck size={16} className="text-[#145331]" />
            <p className="text-xs font-medium text-gray-400">
              Akses akun aman dan terlindungi
            </p>
          </div>
        </div>
      </form>
    </AuthLayout>
  );
}
