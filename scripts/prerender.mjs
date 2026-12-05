import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const SSR_DIR = path.resolve(process.cwd(), 'dist-ssr');
const HTML_PATH = path.join(DIST_DIR, 'index.html');
const SSR_ENTRY = path.join(SSR_DIR, 'entry-server.js');

const ROUTES = ['/', '/patches', '/tools', '/community'];

async function prerender() {
  if (!fs.existsSync(HTML_PATH) || !fs.existsSync(SSR_ENTRY)) {
    throw new Error('Missing dist/index.html or dist-ssr/entry-server.js');
  }

  const template = fs.readFileSync(HTML_PATH, 'utf8');
  const { render } = await import(pathToFileURL(SSR_ENTRY).href);

  for (const route of ROUTES) {
    const appHtml = render(route);
    const pageHtml = template.replace('<!--app-html-->', appHtml);
    const targetFile =
      route === '/'
        ? HTML_PATH
        : path.join(DIST_DIR, route.slice(1), 'index.html');

    fs.mkdirSync(path.dirname(targetFile), { recursive: true });
    fs.writeFileSync(targetFile, pageHtml, 'utf8');
  }

  // SPA fallback for static hosts
  fs.copyFileSync(HTML_PATH, path.join(DIST_DIR, '404.html'));

  fs.rmSync(SSR_DIR, { recursive: true, force: true });
  console.log(`[prerender] Pre-rendered ${ROUTES.length} routes into dist/ for zero-JS & SEO.`);
}

prerender();
