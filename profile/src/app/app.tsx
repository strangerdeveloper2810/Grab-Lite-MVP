import { Suspense, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Pages
import { ProfilePage } from '../pages';

// Components - Copy QueryProvider locally for now
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactNode } from 'react';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      retry: 1,
    },
  },
});

interface QueryProviderProps {
  children: ReactNode;
}

const QueryProvider = ({ children }: QueryProviderProps) => {
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};

// Styles - Use local styles
import '../styles.css';

function ProfileApp() {
  return (
    <QueryProvider>
      <Routes>
        <Route
          path="/*"
          element={
            <Suspense
              fallback={
                <div className="flex items-center justify-center min-h-screen">
                  Loading Profile...
                </div>
              }
            >
              <ProfilePage />
            </Suspense>
          }
        />
      </Routes>
    </QueryProvider>
  );
}

// Export for Module Federation
export default ProfileApp;

// Mount if running standalone
if (document.getElementById('root')) {
  const rootElement = document.getElementById('root')!;

  // Check if React root already exists
  if (!(rootElement as any)._reactRootContainer) {
    const root = createRoot(rootElement);
    (rootElement as any)._reactRootContainer = root;

    root.render(
      <StrictMode>
        <BrowserRouter>
          <ProfileApp />
        </BrowserRouter>
      </StrictMode>
    );
  } else {
    // Update existing root
    (rootElement as any)._reactRootContainer.render(
      <StrictMode>
        <BrowserRouter>
          <ProfileApp />
        </BrowserRouter>
      </StrictMode>
    );
  }
}
