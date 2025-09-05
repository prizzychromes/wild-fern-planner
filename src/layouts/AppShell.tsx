import { memo } from 'react';
import type { ReactNode } from 'react';
import { useUIStore } from '../store/ui';

const navLinks = [
  { href: '/events', label: 'Events' },
  { href: '/timeline', label: 'Timeline' },
  { href: '/vendors', label: 'Vendors' },
  { href: '/settings', label: 'Settings' },
];

const Topbar = memo(() => (
  <header className="fixed top-0 left-0 right-0 h-[64px] bg-white/90 backdrop-blur border-b border-slate-200 px-[16px] flex items-center justify-between z-[40]">
    <span className="font-serif text-[20px] tracking-[-0.4px]">Wild Fern Planner</span>
    <button
      className="md:hidden h-[44px] px-[12px] rounded-[8px] bg-brand text-white hover:bg-brand-600"
      aria-label="Open sidebar"
      onClick={() => useUIStore.getState().setSidebarOpen(true)}
    >
      ☰
    </button>
  </header>
));

const Sidebar = memo(() => {
  const sidebarOpen = useUIStore((s) => s.sidebarOpen);
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:block w-[280px] bg-ink-900 text-white pt-[64px] min-h-screen fixed left-0 top-0 z-[30]">
        <nav className="flex flex-col gap-[8px] mt-[24px]">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="h-[44px] px-[12px] rounded-[8px] hover:bg-white/10 flex items-center"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </aside>
      {/* Mobile drawer */}
      <div
        className={`md:hidden fixed inset-0 bg-black/40 z-[50] transition-opacity duration-200 ${
          sidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => useUIStore.getState().setSidebarOpen(false)}
        aria-hidden={!sidebarOpen}
      />
      <div
        className={`md:hidden fixed left-0 top-0 h-full w-[280px] bg-ink-900 z-[60] transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
      >
        <nav className="flex flex-col gap-[8px] mt-[80px] px-[8px]">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="h-[44px] px-[12px] rounded-[8px] hover:bg-white/10 flex items-center text-white"
              onClick={() => useUIStore.getState().setSidebarOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
});

export const AppShell = memo(function AppShell({ children }: { children: ReactNode }) {
  return (
    <div>
      <Topbar />
      <Sidebar />
      <main
        id="main"
        className="p-[16px] sm:p-[24px] bg-white rounded-tl-[16px] mx-auto max-w-[1200px] min-h-screen pt-[80px] overflow-y-auto scroll-mt-[80px]"
      >
        {children}
      </main>
    </div>
  );
});
