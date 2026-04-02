
import { BrowserRouter, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Header from './components/Header';
import AppRoutes from './routes/AppRoutes';

function AppShell() {
  const location = useLocation();
  const hideHeader = location.pathname === '/';
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (hideHeader) {
      setIsLoading(false);
      return undefined;
    }

    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, [location.pathname, hideHeader]);

  return (
    <>
      {!hideHeader && isLoading && (
        <div className="page-loader" role="status" aria-live="polite">
          <div className="spinner"></div>
          <span className="loader-text">Loading...</span>
        </div>
      )}
      {!hideHeader && <Header />}
      <AppRoutes />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
