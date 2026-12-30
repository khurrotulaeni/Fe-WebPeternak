
import { useState, type ChangeEvent, type FormEvent } from 'react';

import AuthLayout from '../components/auth/AuthLayout';
import { register, type User } from '../services/auth';

import {
  UserRound,
  Mail,
  Phone,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Leaf,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

type RegisterPageProps = {
  onRegistered: (user: User) => void;
  onLogin: () => void;
};

export default function RegisterPage({
  onRegistered,
  onLogin,
}: RegisterPageProps) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const set = (field: keyof typeof form) =>
    (e: ChangeEvent<HTMLInputElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const validate = () => {
    if (form.name.trim().length < 2) {
      return 'Nama minimal 2 karakter.';
    }

    if (
      form.phone.trim() &&
      !/^\+?[0-9\s\-()]+$/.test(form.phone.trim())
    ) {
      return 'Nomor telepon tidak valid.';
    }

    if (form.password.length < 6) {
      return 'Kata sandi minimal 6 karakter.';
    }

    if (form.password !== form.confirmPassword) {
      return 'Konfirmasi kata sandi tidak cocok.';
    }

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
          phone: form.phone.trim() || undefined,
        })
      );
    } catch (err) {
      setError((err as Error).message);
      setLoading(false);
    }
  };

  const passwordStrength =
    form.password.length === 0
      ? 0
      : form.password.length < 6
        ? 1
        : form.password.length < 8
          ? 2
          : 3;

  const inputClass =
    'w-full rounded-xl border border-gray-200 bg-[#FAFCFA] py-3 pl-11 pr-4 text-sm text-gray-700 outline-none transition-all duration-300 placeholder:text-gray-400 hover:border-gray-300 focus:border-[#145331] focus:bg-white focus:ring-4 focus:ring-[#145331]/10';

  const iconClass =
    'absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 transition-colors';

  return (
    <AuthLayout>
      <form
        onSubmit={handleSubmit}
        className="animate-[fadeIn_0.7s_ease-out_both]"
      >
        {/* Header */}
        <div className="mb-6">
          <div className="mb-5 flex items-center justify-between">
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
              REGISTER
            </div>
          </div>

          <div className="mb-3 h-1 w-12 rounded-full bg-lime-500" />

          <h1 className="text-3xl font-extrabold tracking-tight text-[#173D29]">
            Buat Akun
            <span className="text-lime-600">.</span>
          </h1>

          <p className="mt-2 text-sm leading-relaxed text-gray-500">
            Bergabunglah bersama QURBANKAN dan mulai perjalanan Anda
            sebagai peternak.
          </p>
        </div>

        {/* Progress */}
        <div className="mb-6 rounded-xl border border-green-100 bg-[#F5FAF6] p-3.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#145331] text-xs font-bold text-white">
                1
              </div>

              <div>
                <p className="text-xs font-bold text-[#145331]">
                  Pembuatan Akun
                </p>
                <p className="text-[10px] text-gray-500">
                  Lengkapi informasi akun Anda
                </p>
              </div>
            </div>

            <span className="text-xs font-semibold text-[#145331]">
              1 dari 2
            </span>
          </div>

          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-green-100">
            <div className="h-full w-1/2 rounded-full bg-[#145331]" />
          </div>
        </div>

        {/* Nama */}
        <div className="mb-4">
          <label
            htmlFor="register-name"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            Nama Lengkap
          </label>

          <div className="group relative">
            <UserRound size={19} className={iconClass} />

            <input
              id="register-name"
              type="text"
              placeholder="Masukkan nama lengkap"
              required
              minLength={2}
              autoComplete="name"
              value={form.name}
              onChange={set('name')}
              className={inputClass}
            />
          </div>
        </div>

        {/* Email */}
        <div className="mb-4">
          <label
            htmlFor="register-email"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            Alamat Email
          </label>

          <div className="group relative">
            <Mail size={19} className={iconClass} />

            <input
              id="register-email"
              type="email"
              placeholder="nama@email.com"
              required
              maxLength={70}
              autoComplete="email"
              value={form.email}
              onChange={set('email')}
              className={inputClass}
            />
          </div>
        </div>

        {/* Telepon */}
        <div className="mb-4">
          <label
            htmlFor="register-phone"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            Nomor Telepon
            <span className="ml-1.5 text-xs font-normal text-gray-400">
              (Opsional)
            </span>
          </label>

          <div className="group relative">
            <Phone size={19} className={iconClass} />

            <input
              id="register-phone"
              type="tel"
              placeholder="Contoh: 081234567890"
              maxLength={25}
              autoComplete="tel"
              value={form.phone}
              onChange={set('phone')}
              className={inputClass}
            />
          </div>
        </div>

        {/* Password */}
        <div className="mb-4">
          <label
            htmlFor="register-password"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            Kata Sandi
          </label>

          <div className="group relative">
            <LockKeyhole size={19} className={iconClass} />

            <input
              id="register-password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Buat kata sandi"
              required
              minLength={6}
              maxLength={255}
              autoComplete="new-password"
              value={form.password}
              onChange={set('password')}
              className={`${inputClass} pr-12`}
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={
                showPassword
                  ? 'Sembunyikan kata sandi'
                  : 'Tampilkan kata sandi'
              }
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-gray-400 transition-colors hover:bg-green-50 hover:text-[#145331]"
            >
              {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>

          {/* Password Strength */}
          {form.password.length > 0 && (
            <div className="mt-2.5">
              <div className="flex gap-1">
                {[1, 2, 3].map((level) => (
                  <div
                    key={level}
                    className={`h-1 flex-1 rounded-full transition-colors ${
                      passwordStrength >= level
                        ? level === 1
                          ? 'bg-red-400'
                          : level === 2
                            ? 'bg-yellow-400'
                            : 'bg-green-500'
                        : 'bg-gray-200'
                    }`}
                  />
                ))}
              </div>

              <p className="mt-1 text-[10px] text-gray-400">
                {passwordStrength === 1
                  ? 'Minimal 6 karakter'
                  : passwordStrength === 2
                    ? 'Kata sandi cukup'
                    : 'Kata sandi lebih kuat'}
              </p>
            </div>
          )}
        </div>

        {/* Confirm Password */}
        <div className="mb-5">
          <label
            htmlFor="register-confirm-password"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            Konfirmasi Kata Sandi
          </label>

          <div className="group relative">
            <LockKeyhole size={19} className={iconClass} />

            <input
              id="register-confirm-password"
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="Masukkan ulang kata sandi"
              required
              autoComplete="new-password"
              value={form.confirmPassword}
              onChange={set('confirmPassword')}
              className={`${inputClass} pr-12`}
            />

            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword((prev) => !prev)
              }
              aria-label={
                showConfirmPassword
                  ? 'Sembunyikan konfirmasi kata sandi'
                  : 'Tampilkan konfirmasi kata sandi'
              }
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-gray-400 transition-colors hover:bg-green-50 hover:text-[#145331]"
            >
              {showConfirmPassword ? (
                <EyeOff size={19} />
              ) : (
                <Eye size={19} />
              )}
            </button>
          </div>

          {form.confirmPassword.length > 0 && (
            <div className="mt-2 flex items-center gap-1.5">
              {form.password === form.confirmPassword ? (
                <>
                  <CheckCircle2 size={13} className="text-green-600" />
                  <span className="text-[11px] text-green-600">
                    Kata sandi cocok
                  </span>
                </>
              ) : (
                <span className="text-[11px] text-red-500">
                  Kata sandi belum cocok
                </span>
              )}
            </div>
          )}
        </div>

        {/* Error */}
        {error && (
          <div
            role="alert"
            className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
          >
            {error}
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#145331] to-[#207343] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-green-900/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-[#0B3D20] hover:to-[#145331] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            'Memproses...'
          ) : (
            <>
              Buat Akun Sekarang
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </>
          )}
        </button>

        {/* Login */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            Sudah memiliki akun?
          </p>

          <button
            type="button"
            onClick={onLogin}
            className="mt-2 text-sm font-bold text-[#145331] transition-colors hover:text-lime-700 hover:underline"
          >
            Masuk ke akun Anda
            <ArrowRight size={14} className="ml-1 inline" />
          </button>
        </div>

        {/* Footer */}
        <div className="mt-7 border-t border-gray-100 pt-5">
          <div className="flex items-center justify-center gap-2">
            <ShieldCheck size={16} className="text-[#145331]" />
            <p className="text-xs font-medium text-gray-400">
              Informasi akun Anda terlindungi
            </p>
          </div>
        </div>
      </form>
    </AuthLayout>
  );
}
