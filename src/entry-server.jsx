import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import data from '../wardrobe.json';

// Used only at build time (scripts/prerender.mjs) to bake the catalogue into dist/index.html.
export function render() {
  return renderToString(<App initialData={data} />);
}
