import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { routes } from '../src/data/routes.js';
import { getPageMeta } from '../src/lib/seo.js';

const root = resolve(process.cwd());
const output = resolve(root, 'public/sitemap.xml');

const urls = routes.map((route) => {
  const { url } = getPageMeta(route);
  return `  <url>\n    <loc>${url}</loc>\n  </url>`;
});

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`;

await mkdir(dirname(output), { recursive: true });
await writeFile(output, sitemap, 'utf8');
console.log(`Generated sitemap with ${routes.length} canonical URLs`);
