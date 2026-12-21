import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('site-theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  useEffect(() => {
    const rootBody = document.body;
    if (theme === 'light') {
      rootBody.classList.remove('dark-mode');
      rootBody.classList.add('light-mode');
    } else {
      rootBody.classList.remove('light-mode');
      rootBody.classList.add('dark-mode');
    }
    localStorage.setItem('site-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isDark: theme === 'dark' }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
