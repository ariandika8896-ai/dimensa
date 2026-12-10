import React, { useEffect, useState } from 'react';
import {
  Home,
  LayoutDashboard,
  Menu,
  Settings,
  Shield,
  X,
} from 'lucide-react';
import { AppRoute, PlayerProfile } from '../types/game';
import { BrandLogo } from './BrandLogo';
import { soundEngine } from '../utils/audio';

interface TopNavbarProps {
  currentRoute: AppRoute;
  profile: PlayerProfile | null;
  theme?: 'dark' | 'mint';
  onNavigate: (route: AppRoute) => void;
}

interface NavMenuItem {
  id: string;
  route: AppRoute;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_LINKS: NavMenuItem[] = [
  { id: 'welcome', route: 'welcome', label: 'Halaman Pembuka', icon: Shield },
  { id: 'home', route: 'home', label: 'Beranda', icon: Home },
  { id: 'dashboard', route: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'settings', route: 'settings', label: 'Pengaturan', icon: Settings },
];

export const TopNavbar: React.FC<TopNavbarProps> = ({
  currentRoute,
  profile: _profile,
  theme = 'mint',
  onNavigate,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const isMint = theme === 'mint';

  useEffect(() => {
    if (!sidebarOpen) return undefined;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSidebarOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [sidebarOpen]);

  const handleLinkClick = (route: AppRoute) => {
    soundEngine.playClick();
    setSidebarOpen(false);
    onNavigate(route);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-md ${
          isMint
            ? 'border-[#CBE6F5] bg-[#FFFFFF]/95 shadow-[0_4px_18px_-8px_rgba(49,159,216,0.2)]'
            : 'border-slate-800/80 bg-[#060B19]/90'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Left Zone: Navigation Menu Icon */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setSidebarOpen((prev) => !prev);
              }}
              className={`inline-flex items-center justify-center p-2 rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 ${
                isMint
                  ? 'border-[#CBE6F5] bg-[#F0F8FF] text-[#29445A] hover:bg-[#E1F2FE] focus-visible:ring-[#319FD8]'
                  : 'border-slate-800 bg-slate-900 text-slate-200 hover:bg-slate-800 focus-visible:ring-cyan-400'
              }`}
              aria-label={sidebarOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={sidebarOpen}
              aria-controls="dimensa-nav-sidebar"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Right Zone: Brand Identity (Logo + DIMENSA) */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className={`inline-flex items-center text-right shrink-0 focus-visible:outline-none focus-visible:ring-2 rounded-lg py-1 ${
              isMint ? 'focus-visible:ring-[#319FD8]' : 'focus-visible:ring-cyan-400'
            }`}
            aria-label="DIMENSA"
          >
            <BrandLogo size="nav" theme={theme} />
          </button>
        </div>
      </header>

      {/* Vertical Navigation Sidebar Drawer (Desktop & Mobile) */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 flex"
          role="dialog"
          aria-modal="true"
          aria-label="Menu Navigasi DIMENSA"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-[#15283B]/35 backdrop-blur-[2px]"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />

          {/* Sidebar Panel */}
          <aside
            id="dimensa-nav-sidebar"
            className={`relative z-10 w-72 max-w-[82vw] h-full flex flex-col border-r shadow-2xl ${
              isMint
                ? 'bg-[#FFFFFF] border-[#CBE6F5] text-[#29445A]'
                : 'bg-[#080F24] border-slate-800 text-slate-100'
            }`}
          >
            <div
              className={`h-16 px-4 flex items-center justify-between border-b ${
                isMint ? 'border-[#CBE6F5]' : 'border-slate-800'
              }`}
            >
              <BrandLogo size="sm" theme={theme} />
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setSidebarOpen(false);
                }}
                className={`p-1.5 rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 ${
                  isMint
                    ? 'border-[#CBE6F5] bg-[#F0F8FF] text-[#29445A] hover:bg-[#E1F2FE] focus-visible:ring-[#319FD8]'
                    : 'border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800 focus-visible:ring-cyan-400'
                }`}
                aria-label="Tutup menu navigasi"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto p-3 space-y-1.5" aria-label="Navigasi Utama">
              {NAV_LINKS.map((item) => {
                const Icon = item.icon;
                const active =
                  item.route === 'dashboard'
                    ? ['dashboard', 'materials', 'videos', 'map', 'play_level', 'shop', 'achievements', 'profile'].includes(currentRoute)
                    : currentRoute === item.route;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleLinkClick(item.route)}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left text-sm transition-colors border ${
                      isMint
                        ? active
                          ? 'bg-[#E6F7FF] text-[#1D7FB4] border-[#54BCEB]/60 font-semibold'
                          : 'bg-transparent text-[#29445A] border-transparent hover:bg-[#F0F8FF] hover:border-[#D8EEFA] font-medium'
                        : active
                          ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40 font-semibold'
                          : 'bg-transparent text-slate-300 border-transparent hover:bg-slate-900 hover:text-white font-medium'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>
        </div>
      )}
    </>
  );
};
