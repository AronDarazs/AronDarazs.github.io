import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { ThemeProvider } from './context/ThemeContext';
import { PreferencesProvider } from './context/PreferencesContext';
import App from './App';
import './styles/index.css';

const rootElement = document.getElementById('root');
const app = (
  <React.StrictMode>
    <ThemeProvider>
      <PreferencesProvider>
        <App />
      </PreferencesProvider>
    </ThemeProvider>
  </React.StrictMode>
);

const hasPrerenderedMarkup = rootElement.hasChildNodes();

if (hasPrerenderedMarkup) {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
