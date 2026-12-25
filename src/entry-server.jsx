import React from 'react';
import { renderToString } from 'react-dom/server';
import { ThemeProvider } from './context/ThemeContext';
import { PreferencesProvider } from './context/PreferencesContext';
import App from './App';

export function render(initialHash = '#/') {
  return renderToString(
    <ThemeProvider>
      <PreferencesProvider>
        <App initialHash={initialHash} />
      </PreferencesProvider>
    </ThemeProvider>
  );
}
