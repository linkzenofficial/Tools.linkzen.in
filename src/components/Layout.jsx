import React, { useState, useEffect } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { Settings2, ArrowLeft, Sun, Moon } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const Layout = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';
  
  // Initialize theme from localStorage or system preference
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('mahi-theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('mahi-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{ 
        padding: '1rem 0',
        background: 'var(--header-bg)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--glass-border)',
        position: 'sticky',
        top: 0,
        zIndex: 50
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-primary)' }}>
            <div style={{ 
              background: 'white',
              padding: '2px',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              width: '40px',
              height: '40px'
            }}>
              <img src="/logo.png" alt="Mahi Tools Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
            <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.5px' }}>Mahi Tools</h1>
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button 
              onClick={toggleTheme}
              className="btn btn-secondary"
              style={{ padding: '0.5rem', borderRadius: '50%', width: '40px', height: '40px' }}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {!isHome && (
              <Link to="/" className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
                <ArrowLeft size={16} />
                Back to Home
              </Link>
            )}
          </div>
        </div>
      </header>


      <main style={{ flex: 1, padding: '3rem 0' }}>
        <div className="container animate-fade-in">
          <Outlet />
        </div>
      </main>

      <footer style={{ 
        padding: '2rem 0',
        borderTop: '1px solid var(--glass-border)',
        textAlign: 'center',
        marginTop: 'auto',
        background: 'rgba(15, 23, 42, 0.5)'
      }}>
        <p style={{ margin: 0, fontSize: '0.875rem' }}>© 2026 Mahi Tools. All tools run locally in your browser for maximum privacy.</p>
      </footer>
    </div>
  );
};

export default Layout;
