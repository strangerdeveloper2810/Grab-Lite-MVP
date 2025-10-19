import { Suspense, lazy } from 'react';
import { ErrorBoundary } from 'react-error-boundary';

// Lazy load remote components with proper error handling
const BookingApp = lazy(() =>
  import('booking/BookingApp').catch(() => ({
    default: () => (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Booking App Unavailable
          </h2>
          <p className="text-gray-600">
            Please ensure booking app is running on port 4201
          </p>
        </div>
      </div>
    ),
  }))
);

const ProfileApp = lazy(() =>
  import('profile/ProfileApp').catch(() => ({
    default: () => (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Profile App Unavailable
          </h2>
          <p className="text-gray-600">
            Please ensure profile app is running on port 4202
          </p>
        </div>
      </div>
    ),
  }))
);

function ErrorFallback({
  error,
  resetErrorBoundary,
}: {
  error: Error;
  resetErrorBoundary: () => void;
}) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="text-center">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          Something went wrong
        </h2>
        <p className="text-gray-600 mb-4">{error.message}</p>
        <button
          onClick={resetErrorBoundary}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          Try again
        </button>
      </div>
    </div>
  );
}

export function BookingMicroFrontend() {
  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <Suspense
        fallback={
          <div className="flex items-center justify-center min-h-screen bg-gray-50">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading Booking App...</p>
            </div>
          </div>
        }
      >
        <BookingApp />
      </Suspense>
    </ErrorBoundary>
  );
}

export function ProfileMicroFrontend() {
  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <Suspense
        fallback={
          <div className="flex items-center justify-center min-h-screen bg-gray-50">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading Profile App...</p>
            </div>
          </div>
        }
      >
        <ProfileApp />
      </Suspense>
    </ErrorBoundary>
  );
}
