
import type { ReactNode } from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

type AdminLayoutProps = {
  activePage: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  children: ReactNode;
  user: {
    name: string;
    role: string;
  };
};

export default function AdminLayout({
  activePage,
  onNavigate,
  onLogout,
  children,
  user,
}: AdminLayoutProps) {
  return (
    <div className="flex min-h-screen w-full bg-[#F6F8F7] text-slate-800">
      <Sidebar
        activePage={activePage}
        onNavigate={onNavigate}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          onLogout={onLogout}
          user={user}
        />

        <main className="w-full flex-1 px-5 py-5 lg:px-7 lg:py-6">
          {children}
        </main>
      </div>
    </div>
  );
}
