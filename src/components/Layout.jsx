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
        padding: 'clamp(0.5rem, 2vw, 1rem) 0',
        background: 'var(--header-bg)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--glass-border)',
        position: 'sticky',
        top: 0,
        zIndex: 50
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-primary)' }}>
            <div style={{ 
              background: 'var(--card-bg)',
              padding: '4px',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '36px',
              height: '36px',
              border: '1px solid var(--card-border)'
            }}>
              <img src="/logo.png" alt="Mahi Tools Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
            <h1 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.5px', whiteSpace: 'nowrap' }}>Mahi Tools</h1>
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button 
              onClick={toggleTheme}
              className="btn btn-secondary"
              style={{ padding: 0, borderRadius: '50%', width: '36px', height: '36px', flexShrink: 0 }}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {!isHome && (
              <Link to="/" className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ArrowLeft size={18} />
                Back
              </Link>
            )}

            {isHome && (
              <a 
                href="#coming-soon" 
                className="btn btn-secondary" 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem',
                  background: 'var(--card-bg)',
                  border: '1px solid var(--card-border)',
                  padding: '0.5rem 1rem'
                }}
              >
                Upcoming
              </a>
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
        padding: '2rem 1rem',
        borderTop: '1px solid var(--glass-border)',
        textAlign: 'center',
        marginTop: 'auto',
        background: 'var(--header-bg)'
      }}>
        <p style={{ margin: 0, fontSize: 'clamp(0.75rem, 3vw, 0.875rem)', opacity: 0.8 }}>© 2026 Mahi Tools. All tools run locally in your browser for maximum privacy.</p>
      </footer>
    </div>
  );
};

export default Layout;
