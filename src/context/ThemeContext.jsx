import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    try {
      if (localStorage.getItem('teljeskep-theme') === 'dark') {
        setTheme('dark');
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    const rootBody = document.body;
    rootBody.classList.remove('dark-mode', 'light-mode');
    rootBody.classList.add(theme === 'dark' ? 'dark-mode' : 'light-mode');
    try {
      localStorage.setItem('teljeskep-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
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
