import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { ROUTES, SITE_URL } from './src/routes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, 'dist');
const serverDir = path.resolve(distDir, 'server');

function escapeAttr(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function buildHeadTags(route) {
  const canonicalUrl = route.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${route.path}`;
  const title = escapeAttr(route.title);
  const description = escapeAttr(route.description);
  const ogImage = escapeAttr(route.ogImage);

  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${canonicalUrl}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${canonicalUrl}" />`,
    `<meta property="og:image" content="${ogImage}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${ogImage}" />`,
  ].join('\n  ');
}

async function prerender() {
  const templatePath = path.resolve(distDir, 'index.html');
  const template = fs.readFileSync(templatePath, 'utf-8');

  const serverEntryUrl = pathToFileURL(path.resolve(serverDir, 'entry-server.js')).href;
  const { render } = await import(serverEntryUrl);

  for (const route of ROUTES) {
    const appHtml = render(route.path);
    const headTags = buildHeadTags(route);

    const html = template
      .replace(/<!--app-head-start-->[\s\S]*?<!--app-head-end-->/, headTags)
      .replace('<!--app-html-->', appHtml);

    const outputPath =
      route.path === '/'
        ? path.resolve(distDir, 'index.html')
        : path.resolve(distDir, route.path.replace(/^\//, ''), 'index.html');

    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, html, 'utf-8');
    console.log(`Pre-rendered: ${route.path} -> ${path.relative(__dirname, outputPath)}`);
  }

  fs.rmSync(serverDir, { recursive: true, force: true });
}

prerender().catch((err) => {
  console.error('Pre-rendering failed:', err);
  process.exit(1);
});
