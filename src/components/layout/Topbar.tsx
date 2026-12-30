
import { useEffect, useState } from 'react';
import {  LogOut, Clock, CalendarDays } from 'lucide-react';

type TopbarProps = {
  onLogout: () => void;
  user: {
    name: string;
    role: string;
  };
};

export default function Topbar({ onLogout, user }: TopbarProps) {
  const [now, setNow] = useState(new Date());

  // Memperbarui jam setiap detik
  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const initials = user.name
    ?.trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join('') || 'AD';

  const roleLabel =
    user.role === 'admin'
      ? 'Admin Pengelola'
      : user.role === 'farmer'
        ? 'Peternak'
        : user.role;

  const dateLabel = now.toLocaleDateString('id-ID', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  const timeLabel = now.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  return (
    <header className="min-h-16 bg-white border-b border-slate-200 px-5 lg:px-7 py-2 flex items-center justify-between gap-4 sticky top-0 z-20">


      {/* Tanggal dan Jam */}
      <div className="flex items-center gap-3 lg:gap-5">

        <div className="hidden sm:flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-green-50 text-[#145331] flex items-center justify-center">
            <CalendarDays className="w-4 h-4" />
          </div>

          <div>
            <p className="text-[11px] text-slate-400">
              Tanggal Hari Ini
            </p>
            <p className="text-xs font-semibold text-slate-700 capitalize">
              {dateLabel}
            </p>
          </div>
        </div>

        <div className="hidden sm:block w-px h-8 bg-slate-200" />

        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-green-50 text-[#145331] flex items-center justify-center">
            <Clock className="w-4 h-4" />
          </div>

          <div>
            <p className="text-[11px] text-slate-400">
              Waktu Sekarang
            </p>
            <p className="text-sm font-bold text-[#145331] tabular-nums">
              {timeLabel}
            </p>
          </div>
        </div>
      </div>

      {/* User Profile */}
      <div className="flex items-center gap-3">

        <div className="flex items-center gap-2.5 px-2 py-1.5 rounded-xl hover:bg-slate-50 transition-colors">
          <div className="w-9 h-9 rounded-full bg-[#145331] text-white flex items-center justify-center text-xs font-bold shadow-sm">
            {initials}
          </div>

          <div className="hidden sm:block text-left">
            <p className="text-[13px] font-semibold text-slate-800 leading-tight">
              {user.name}
            </p>

            <p className="text-[11px] text-slate-500 mt-0.5">
              {roleLabel}
            </p>
          </div>
        </div>

        <div className="w-px h-7 bg-slate-200" />

        <button
          onClick={onLogout}
          title="Keluar"
          className="p-2.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
        >
          <LogOut className="w-4 h-4" />
        </button>

      </div>
    </header>
  );
}
