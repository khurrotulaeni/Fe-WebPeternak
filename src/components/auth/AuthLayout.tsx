import type { InputHTMLAttributes, ReactNode } from 'react';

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
    <div className="flex min-h-screen flex-col bg-[#F6F8F7] md:flex-row">
      <div className="flex flex-col justify-center bg-[#145331] p-8 text-white md:w-1/2 md:p-16">
        <h2>QURBANKAN</h2>
        <h1 className="my-4 text-3xl leading-snug md:text-4xl">
          Portal Admin dan Peternak
        </h1>
        <p>Kelola marketplace hewan qurban dan jual hewan ternak terbaikmu.</p>
      </div>

      <div className="flex items-center justify-center p-6 md:w-1/2">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-sm">
          {children}
        </div>
      </div>
    </div>
  );
}