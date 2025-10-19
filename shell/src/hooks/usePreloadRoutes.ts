import { useEffect } from "react";

// Preload critical routes for better UX
export const usePreloadRoutes = () => {
  useEffect(() => {
    // Preload critical pages after initial load
    const preloadPages = () => {
      // Preload HomePage (most used)
      import("../pages").then(() => {
        // Preload BookingPage (second most used)
        import("../pages").then(() => {
          // Preload ProfilePage (less critical)
          import("../pages");
        });
      });
    };

    // Delay preloading to not interfere with initial load
    const timer = setTimeout(preloadPages, 2000);

    return () => clearTimeout(timer);
  }, []);
};
