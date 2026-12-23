
import type { ReactNode } from 'react';

// Pilihan warna Badge
const variants = {
  green: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  amber: 'bg-amber-50 text-amber-700 border-amber-200',
  red: 'bg-rose-50 text-rose-700 border-rose-200',
  blue: 'bg-sky-50 text-sky-700 border-sky-200',
  gray: 'bg-slate-100 text-slate-600 border-slate-200',
};

// Tipe warna Badge
type BadgeType = keyof typeof variants;

// Tipe Props Badge
type BadgeProps = {
  children: ReactNode;
  type?: BadgeType;
};

// Komponen Badge
export default function Badge({ children, type = 'gray' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
        variants[type]
      }`}
    >
      {children}
    </span>
  );
}
