import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async'; 
import App from './App.jsx';
import "./index.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-sans/700.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";

const app = (
  <StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </StrictMode>
);

const container = document.getElementById('root');

if (window.__PRERENDER__) {
  // Build-time snapshot (scripts/prerender.js): server-rendered markup is exactly what hydrateRoot
  // expects on a visitor's first render, and it leaves out effects, browser storage and third-party
  // scripts. The server renderer is loaded only here, so visitors never download it.
  import('react-dom/server')
    .then(({ renderToString }) => {
      window.__PRERENDER_HTML__ = renderToString(app);
    })
    .catch((err) => {
      window.__PRERENDER_ERROR__ = String(err?.stack || err);
    });
} else if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}

