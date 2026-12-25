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

const isPrerenderedHome = !window.location.hash || window.location.hash === '#/' || window.location.hash === '#/home';

if (rootElement.hasChildNodes() && isPrerenderedHome) {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
