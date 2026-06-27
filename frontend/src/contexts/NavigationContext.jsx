import { createContext, useContext, useState, useEffect } from 'react';

const NavigationContext = createContext(null);

export function NavigationProvider({ children }) {
  // Parse initial route straight from URL path on refresh (e.g., domain.com/login)
  const getInitialRoute = () => {
    const path = window.location.pathname;
    if (path === '/login') return 'login';
    if (path === '/dashboard') return 'dashboard';
    return 'landing';
  };

  const [currentRoute, setCurrentRoute] = useState(getInitialRoute);

  const navigateTo = (route) => {
    setCurrentRoute(route);
    
    // Compute URL token matching target path string parameters
    const urlPath = route === 'landing' ? '/' : `/${route}`;
    
    // Native HTML5 History state push to update browser URL bar cleanly
    window.history.pushState({ route }, '', urlPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Synchronize browser native back/forward arrow click interactions
  useEffect(() => {
    const handlePopState = (event) => {
      if (event.state && event.state.route) {
        setCurrentRoute(event.state.route);
      } else {
        setCurrentRoute('landing');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return (
    <NavigationContext.Provider value={{ currentRoute, navigateTo }}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useAppNavigation() {
  const context = useContext(NavigationContext);
  if (!context) throw new Error("useAppNavigation must be mounted within a NavigationProvider.");
  return context;
}
