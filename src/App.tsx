import { memo } from 'react';
import { BrowserRouter } from 'react-router-dom';
import './App.css';
import ErrorBoundary from './components/ErrorBoundary';
import * as Sentry from '@sentry/react';
import ErrorFallback from './components/ErrorFallback';

const AppShell = memo(function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-stone-50 text-ink-900 antialiased">
      <a
        href="#main"
        className="sr-only focus:not-sr-only fixed top-[8px] left-[8px] bg-white text-slate-900 px-[8px] py-[6px] rounded-[6px] shadow"
      >
        Skip to content
      </a>
      <header className="h-[64px] w-full fixed top-0 left-0 bg-white shadow z-10 flex items-center px-[24px]">
        <span className="font-serif text-[20px] tracking-[-0.4px]">Wild Fern Planner</span>
      </header>
      <main id="main" className="pt-[64px] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand">
        <ErrorBoundary>
          {children}
        </ErrorBoundary>
      </main>
    </div>
  );
});

export default function App() {
  return (
    <Sentry.ErrorBoundary fallback={<ErrorFallback />}>
      <BrowserRouter>
        <AppShell>
          <div className="container mx-auto max-w-[1200px] px-[16px] sm:px-[24px] mt-[32px] mb-[24px]">
            <main className="min-h-screen bg-neutral-50 text-slate-900 px-[16px] sm:px-[24px]">
              <section className="space-y-[12px]">
                <h1 className="font-serif text-[24px] leading-[32px] sm:text-[30px] sm:leading-[36px] tracking-[-0.4px]">Wild Fern Planner</h1>
                <p className="font-sans text-[16px] leading-[24px] text-slate-800">Welcome to your event planning dashboard.</p>
              </section>
            </main>
          </div>
        </AppShell>
      </BrowserRouter>
    </Sentry.ErrorBoundary>
  );
}
