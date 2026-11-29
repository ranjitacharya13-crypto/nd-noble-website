import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';
import { routes } from '../src/data/routes.js';
import { getPageJsonLd, getPageMeta, serializeJsonLd } from '../src/lib/seo.js';

/**
 * Static prerender for the React site. The homepage keeps its existing design;
 * programme and insight routes render the same visual system with crawlable
 * URLs and route-specific metadata.
 */
const root = resolve(process.cwd());
const distRoot = resolve(root, 'dist');
const templatePath = resolve(distRoot, 'index.html');
const rootMarker = '<div id="root"></div>';

const escapeAttribute = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

function replaceOnce(html, pattern, replacement, label) {
  if (!pattern.test(html)) throw new Error(`Could not replace ${label} during prerender`);
  return html.replace(pattern, replacement);
}

function applyHead(template, route) {
  const meta = getPageMeta(route);
  const jsonLd = serializeJsonLd(getPageJsonLd(route));

  let html = template;

  html = replaceOnce(html, /<title>[\s\S]*?<\/title>/, `<title>${escapeAttribute(meta.title)}</title>`, 'title');

  html = replaceOnce(
    html,
    /(<meta\s+name="robots"[^>]*content=")[^"]*(")/i,
    `$1${escapeAttribute(meta.robots ?? 'index, follow, max-image-preview:large')}$2`,
    'robots',
  );

  html = replaceOnce(
    html,
    /(<meta\s+property="og:site_name"[^>]*content=")[^"]*(")/i,
    `$1${escapeAttribute(meta.siteName ?? 'ND Noble')}$2`,
    'og:site_name',
  );

  html = replaceOnce(
    html,
    /(<meta\s+name="description"[^>]*content=")[^"]*(")/i,
    `$1${escapeAttribute(meta.description)}$2`,
    'meta description',
  );

  html = replaceOnce(
    html,
    /(<link\s+rel="canonical"[^>]*href=")[^"]*(")/i,
    `$1${escapeAttribute(meta.url)}$2`,
    'canonical',
  );

  html = replaceOnce(
    html,
    /(<meta\s+property="og:type"[^>]*content=")[^"]*(")/i,
    `$1${escapeAttribute(meta.ogType)}$2`,
    'og:type',
  );

  html = replaceOnce(
    html,
    /(<meta\s+property="og:url"[^>]*content=")[^"]*(")/i,
    `$1${escapeAttribute(meta.url)}$2`,
    'og:url',
  );

  html = replaceOnce(
    html,
    /(<meta\s+property="og:title"[^>]*content=")[^"]*(")/i,
    `$1${escapeAttribute(meta.title)}$2`,
    'og:title',
  );

  html = replaceOnce(
    html,
    /(<meta\s+property="og:description"[^>]*content=")[^"]*(")/i,
    `$1${escapeAttribute(meta.description)}$2`,
    'og:description',
  );

  html = replaceOnce(
    html,
    /(<meta\s+property="og:image"[^>]*content=")[^"]*(")/i,
    `$1${escapeAttribute(meta.image)}$2`,
    'og:image',
  );

  html = replaceOnce(
    html,
    /(<meta\s+property="og:image:alt"[^>]*content=")[^"]*(")/i,
    `$1${escapeAttribute(meta.imageAlt)}$2`,
    'og:image:alt',
  );

  html = replaceOnce(
    html,
    /(<meta\s+property="og:image:width"[^>]*content=")[^"]*(")/i,
    `$1${meta.imageWidth}$2`,
    'og:image:width',
  );

  html = replaceOnce(
    html,
    /(<meta\s+property="og:image:height"[^>]*content=")[^"]*(")/i,
    `$1${meta.imageHeight}$2`,
    'og:image:height',
  );

  html = replaceOnce(
    html,
    /(<meta\s+name="twitter:title"[^>]*content=")[^"]*(")/i,
    `$1${escapeAttribute(meta.title)}$2`,
    'twitter:title',
  );

  html = replaceOnce(
    html,
    /(<meta\s+name="twitter:description"[^>]*content=")[^"]*(")/i,
    `$1${escapeAttribute(meta.description)}$2`,
    'twitter:description',
  );

  html = replaceOnce(
    html,
    /(<meta\s+name="twitter:image"[^>]*content=")[^"]*(")/i,
    `$1${escapeAttribute(meta.image)}$2`,
    'twitter:image',
  );

  html = replaceOnce(
    html,
    /(<meta\s+name="twitter:image:alt"[^>]*content=")[^"]*(")/i,
    `$1${escapeAttribute(meta.imageAlt)}$2`,
    'twitter:image:alt',
  );

  html = replaceOnce(
    html,
    /(<meta\s+name="twitter:card"[^>]*content=")[^"]*(")/i,
    `$1${escapeAttribute(meta.twitterCard ?? 'summary_large_image')}$2`,
    'twitter:card',
  );

  html = replaceOnce(
    html,
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">${jsonLd}</script>`,
    'JSON-LD',
  );

  return html;
}

const server = await createServer({
  root,
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
});

try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx');
  const template = await readFile(templatePath, 'utf8');

  if (!template.includes(rootMarker)) {
    throw new Error('Could not find the #root container in dist/index.html');
  }

  for (const route of routes) {
    const appHtml = renderToString(React.createElement(App, { route }));
    const head = applyHead(template, route);
    const output = head.replace(rootMarker, `<div id="root">${appHtml}</div>`);

    const outputPath =
      route.path === '/'
        ? templatePath
        : resolve(distRoot, route.path.slice(1), 'index.html');

    await mkdir(dirname(outputPath), { recursive: true });
    await writeFile(outputPath, output, 'utf8');
    console.log(`Prerendered ${route.path} (${appHtml.length} chars)`);
  }
} finally {
  await server.close();
}
