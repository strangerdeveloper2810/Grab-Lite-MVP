import { Suspense, lazy, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
// Hooks
import { usePreloadRoutes } from './hooks/usePreloadRoutes';

// Styles
import './styles.css';

// Components
import {
  Layout,
  ProtectedRoute,
  QueryProvider,
  BookingMicroFrontend,
  ProfileMicroFrontend,
} from './components';

// Lazy load pages for better code splitting
const HomePage = lazy(() =>
  import('./pages').then((m) => ({ default: m.HomePage }))
);
const LoginPage = lazy(() =>
  import('./pages').then((m) => ({ default: m.LoginPage }))
);

function App() {
  // Preload critical routes
  usePreloadRoutes();
  return (
    <QueryProvider>
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route
            path="/login"
            element={
              <Suspense
                fallback={
                  <div className="flex items-center justify-center min-h-screen">
                    Loading...
                  </div>
                }
              >
                <LoginPage />
              </Suspense>
            }
          />

          {/* Protected routes */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route
              index
              element={
                <Suspense
                  fallback={
                    <div className="flex items-center justify-center min-h-screen">
                      Loading...
                    </div>
                  }
                >
                  <HomePage />
                </Suspense>
              }
            />
            {/* Micro frontend routes */}
            <Route path="booking/*" element={<BookingMicroFrontend />} />
            <Route path="profile/*" element={<ProfileMicroFrontend />} />
          </Route>

          {/* Redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
          }}
        />
      </BrowserRouter>
    </QueryProvider>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
