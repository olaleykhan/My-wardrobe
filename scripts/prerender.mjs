// Runs after the Vite builds: renders the catalogue to HTML and puts it inside
// dist/index.html so the page is readable without running any JavaScript.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const htmlFile = path.join(root, 'dist', 'index.html');
const ssrDir = path.join(root, 'dist-ssr');

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
const html = fs.readFileSync(htmlFile, 'utf8');
const marker = '<div id="root"></div>';
if (!html.includes(marker)) throw new Error('prerender: ' + marker + ' not found in dist/index.html');

fs.writeFileSync(htmlFile, html.replace(marker, () => '<div id="root">' + render() + '</div>'));
fs.rmSync(ssrDir, { recursive: true, force: true });
console.log('prerendered dist/index.html');
