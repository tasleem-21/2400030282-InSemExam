import React, { useState, useEffect } from 'react';

export default function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('theme') || 'light'
  );

  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        gap: 16,
        background: theme === 'light' ? '#f7f7f7' : '#111',
        color: theme === 'light' ? '#111' : '#fff',
        transition: 'all 200ms ease',
        padding: 24
      }}
    >
      <h1>{theme === 'light' ? 'Light Mode' : 'Dark Mode'}</h1>
      <button
        onClick={() => setTheme(t => (t === 'light' ? 'dark' : 'light'))}
        style={{
          padding: '8px 12px',
          borderRadius: 6,
          cursor: 'pointer',
          border: '1px solid rgba(0,0,0,0.08)'
        }}
      >
        Toggle Theme
      </button>
    </main>
  );
}



