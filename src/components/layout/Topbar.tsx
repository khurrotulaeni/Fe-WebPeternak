
import { Search, LogOut } from 'lucide-react';

type TopbarProps = {
  onLogout: () => void;
};

export default function Topbar({ onLogout }: TopbarProps) {
  return (
    <header className="h-16 bg-white border-b border-slate-200 px-5 lg:px-7 flex items-center justify-between sticky top-0 z-20">

      {/* Search Bar */}
      <div className="relative w-full max-w-sm">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />

        <input
          type="text"
          placeholder="Cari pengguna, pesanan, atau hewan..."
          className="w-full pl-9 pr-4 py-2.5 bg-[#F6F8F7] border border-slate-200 rounded-xl text-xs text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#145331]/15 focus:border-[#145331] transition-all"
        />
      </div>

      {/* Admin Profile */}
      <div className="flex items-center gap-3">

        <div className="flex items-center gap-2.5 px-2 py-1.5 rounded-xl hover:bg-slate-50 transition-colors">
          <div className="w-9 h-9 rounded-full bg-[#145331] text-white flex items-center justify-center text-xs font-bold shadow-sm">
            AP
          </div>

          <div className="hidden sm:block text-left">
            <p className="text-[13px] font-semibold text-slate-800 leading-tight">
              Khurrotul Aeny
            </p>

            <p className="text-[11px] text-slate-500 mt-0.5">
              Admin Pengelola
            </p>
          </div>
        </div>

        <div className="w-px h-7 bg-slate-200" />

        <button
          onClick={onLogout}
          title="Keluar"
          className="p-2.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
        >
          <LogOut className="w-4.25 h-4.25" />
        </button>

      </div>
    </header>
  );
}
