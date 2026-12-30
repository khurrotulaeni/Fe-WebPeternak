
import type { InputHTMLAttributes, ReactNode } from 'react';

import '@fontsource/poppins/400.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';
import '@fontsource/poppins/800.css';

import { authStyles } from './authStyles';

type FieldProps = InputHTMLAttributes<HTMLInputElement> & { label: string };

export function Field({ label, ...props }: FieldProps) {
  return (
    <label style={{ display: 'block', marginTop: 16 }}>
      {label}
      <input style={authStyles.input} {...props} />
    </label>
  );
}

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
  <div className="flex h-screen flex-col overflow-hidden bg-[#F6F8F7] md:flex-row">

    {/* Bagian Kiri - Tetap Diam */}
    <div className="relative flex h-[40vh] shrink-0 flex-col justify-center overflow-hidden bg-[#145331] p-8 text-white md:h-screen md:w-1/2 md:p-16">


      {/* Overlay Hijau */}
      <div className="absolute inset-0 bg-[#0B3D20]/70" />

      {/* Konten */}
      <div
        className="relative z-10"
        style={{ fontFamily: 'Poppins, sans-serif' }}
      >
        {/* Logo */}
        <div className="mb-10 flex flex-col items-start gap-3 animate-[fadeIn_1s_ease-out_both]">
          <div className="flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-lime-300/40 bg-lime-300/15 text-3xl shadow-lg">
              🐐
            </div>

            <div>
              <h2 className="text-xl font-extrabold tracking-[0.16em] text-white">
                QURBANKAN<span className="text-lime-300">.</span>
              </h2>

              <p className="mt-1 text-[10px] font-semibold tracking-[0.25em] text-lime-200">
                LIVESTOCK MARKETPLACE
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="h-1 w-10 rounded-full bg-lime-300" />
            <div className="h-1 w-3 rounded-full bg-white/40" />
            <div className="h-1 w-2 rounded-full bg-white/20" />
          </div>
        </div>

        {/* Judul */}
        <h1 className="my-4 text-3xl font-semibold leading-snug md:text-4xl animate-[slideIn_1s_ease-out_0.3s_both]">
          Kelola marketplace hewan qurban dan jual hewan ternak terbaikmu.
        </h1>

        {/* Badge */}
        <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-lime-200/30 bg-white/10 px-4 py-2 backdrop-blur-sm animate-[fadeIn_1.5s_ease-out_0.8s_both]">
          <span className="h-2 w-2 rounded-full bg-lime-300" />
          <span className="text-xs font-medium tracking-wide text-white">
            Platform Marketplace Hewan Qurban
          </span>
        </div>
      </div>
    </div>

    {/* Bagian Kanan - Bisa Scroll */}
    <div className="flex min-h-0 flex-1 items-start justify-center overflow-y-auto p-6 md:h-screen md:w-1/2 md:flex-none md:items-center md:p-8">
      <div className="w-full max-w-md shrink-0 rounded-2xl bg-white p-8 shadow-sm">
        {children}
      </div>
    </div>

  </div>
);
}