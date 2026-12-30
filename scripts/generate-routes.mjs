import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = resolve(__dirname, '..', 'dist');
const sourceHtml = join(distDir, 'index.html');

if (!existsSync(sourceHtml)) {
  throw new Error('dist/index.html not found. Run vite build first.');
}

// Mirror dist/index.html to project detail routes and 404.html so direct visits
// and refreshes work reliably on GitHub Pages.
const routes = [
  'projects/real-time-fraud-detection',
  'projects/digital-image-watermarking',
  'projects/crop-yield-eda',
  'projects/water-scarcity-hybrid-ml',
];

for (const route of routes) {
  const targetDir = join(distDir, route);
  mkdirSync(targetDir, { recursive: true });
  copyFileSync(sourceHtml, join(targetDir, 'index.html'));
}

copyFileSync(sourceHtml, join(distDir, '404.html'));
console.log(`Generated static route entry points for ${routes.length} project routes + 404.html.`);
