import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

const root = document.getElementById('root');

if (import.meta.env.DEV) {
  // On this PC: render from scratch, the app fetches wardrobe.json from the dev server.
  createRoot(root).render(<App />);
} else {
  // Hosted site: the catalogue is already in the HTML (see scripts/prerender.mjs), so attach to it.
  import('../wardrobe.json').then((m) => {
    const app = <App initialData={m.default} />;
    if (root.hasChildNodes()) hydrateRoot(root, app);
    else createRoot(root).render(app);
  });
}
