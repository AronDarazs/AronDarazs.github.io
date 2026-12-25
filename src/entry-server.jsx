import React from 'react';
import { renderToString } from 'react-dom/server';
import { ThemeProvider } from './context/ThemeContext';
import { PreferencesProvider } from './context/PreferencesContext';
import App from './App';

export function render() {
  return renderToString(
    <ThemeProvider>
      <PreferencesProvider>
        <App />
      </PreferencesProvider>
    </ThemeProvider>
  );
}
