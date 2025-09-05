import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
// import ErrorBoundary from './components/ErrorBoundary';
// Update the import path below if ErrorBoundary is located elsewhere, for example:
import ErrorBoundary from './ErrorBoundary';
// Or create the ErrorBoundary component in ./components/ErrorBoundary.tsx if it does not exist.

const Home = lazy(() => import('./pages/Home'));
const NotFound = lazy(() => import('./pages/NotFound'));
// Make sure the Events component exists at the specified path.
// If the file is named differently or located elsewhere, update the import path accordingly.
// Example: If the file is './pages/EventList.tsx', use:
// const Events = lazy(() => import('./pages/EventList'));
// Update the import path below to match the actual file name, e.g. './pages/EventList'
const Events = lazy(() => import('./pages/EventList'));
// Update the import path below if your Login component is named differently or located elsewhere.
// Example: If your file is './pages/LoginPage.tsx', use:
// const Login = lazy(() => import('./pages/LoginPage'));
const Login = lazy(() => import('./pages/Login'));
// Update the import path below to match the actual file name, e.g. './pages/SettingsPage'
// If the file does not exist, create './pages/Settings.tsx' or use the correct file name.
const Settings = lazy(() => import('./pages/SettingsPage'));

const fallback = (
  <div className="h-[56px] w-[56px] animate-spin rounded-full border-2 border-slate-300 border-t-transparent mx-auto mt-[24px]" />
);

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <Suspense fallback={fallback}>
        <ErrorBoundary>
          <Home />
        </ErrorBoundary>
      </Suspense>
    ),
    errorElement: (
      <Suspense fallback={fallback}>
        <ErrorBoundary>
          <NotFound />
        </ErrorBoundary>
      </Suspense>
    ),
  },
  {
    path: '/login',
    element: (
      <Suspense fallback={fallback}>
        <ErrorBoundary>
          <Login />
        </ErrorBoundary>
      </Suspense>
    ),
  },
  {
    path: '/events',
    element: (
      <Suspense fallback={fallback}>
        <ErrorBoundary>
          <Events />
        </ErrorBoundary>
      </Suspense>
    ),
  },
  {
    path: '/events/:id',
    element: (
      <Suspense fallback={fallback}>
        <ErrorBoundary>
          <Events />
        </ErrorBoundary>
      </Suspense>
    ),
  },
  {
    path: '/settings',
    element: (
      <Suspense fallback={fallback}>
        <ErrorBoundary>
          <Settings />
        </ErrorBoundary>
      </Suspense>
    ),
  },
  {
    path: '*',
    element: (
      <Suspense fallback={fallback}>
        <ErrorBoundary>
          <NotFound />
        </ErrorBoundary>
      </Suspense>
    ),
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
