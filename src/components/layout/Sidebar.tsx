
import type { LucideIcon } from 'lucide-react';

import {
  LayoutDashboard,
  ShoppingBag,
  Truck,
  CreditCard,
  Activity,
  Store,
  Beef,
  MessageSquareWarning,
  ShieldCheck
} from 'lucide-react';

type MenuItem = {
  id: string;
  label: string;
  icon: LucideIcon;
};

type SidebarProps = {
  activePage: string;
  onNavigate: (page: string) => void;
};

const pantauMenus: MenuItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'pesanan', label: 'Pesanan', icon: ShoppingBag },
  { id: 'pengiriman', label: 'Pengiriman', icon: Truck },
  { id: 'pembayaran', label: 'Pembayaran', icon: CreditCard },
  { id: 'scan', label: 'Scan Kesehatan', icon: Activity },
];

const kelolaMenus: MenuItem[] = [
  { id: 'peternak', label: 'Peternak', icon: Store },
  { id: 'hewan', label: 'Hewan Ternak', icon: Beef },
  { id: 'pengaduan', label: 'Pengaduan', icon: MessageSquareWarning },
];

export default function Sidebar({
  activePage,
  onNavigate
}: SidebarProps) {

  const renderMenu = (items: MenuItem[]) =>
    items.map((item) => {
      const Icon = item.icon;
      const isActive = activePage === item.id;

      return (
        <button
          key={item.id}
          onClick={() => onNavigate(item.id)}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-all duration-200 ${
            isActive
              ? 'bg-[#145331] text-white shadow-sm'
              : 'text-slate-600 hover:bg-emerald-50 hover:text-[#145331]'
          }`}
        >
          <Icon className="w-4.25 h-4.25 shrink-0" />
          <span>{item.label}</span>
        </button>
      );
    });

  return (
    <aside className="w-60 bg-white border-r border-slate-200 flex flex-col justify-between h-screen sticky top-0 shrink-0">

      <div>
        {/* Brand Header */}
        <div className="px-4 py-5 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#145331] flex items-center justify-center text-white font-bold shadow-sm">
              Q
            </div>

            <div>
              <h1 className="font-bold text-[14px] text-slate-900 tracking-tight leading-none">
                QURBANKAN
              </h1>

              <span className="text-[11px] text-slate-500">
                Admin Pengelola
              </span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="px-3 py-5 space-y-5">

          <div>
            <p className="px-3 text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-2">
              PANTAU
            </p>

            <div className="space-y-1">
              {renderMenu(pantauMenus)}
            </div>
          </div>

          <div>
            <p className="px-3 text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-2">
              KELOLA
            </p>

            <div className="space-y-1">
              {renderMenu(kelolaMenus)}
            </div>
          </div>

        </div>
      </div>

      {/* Footer Note */}
      <div className="p-3">
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-100">
          <div className="flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-[#145331] shrink-0 mt-0.5" />

            <p className="text-[10px] leading-relaxed text-emerald-900">
              <strong>Jaminan Amanah & Syariah:</strong> semua transaksi dipantau melalui rekening bersama.
            </p>
          </div>
        </div>
      </div>

    </aside>
  );
}
