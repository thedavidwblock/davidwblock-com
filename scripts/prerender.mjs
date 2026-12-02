import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const SSR_DIR = path.join(ROOT, 'dist-ssr');
const SITE_URL = 'https://davidwblock.com';

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectMeta(template, meta, appHtml) {
  const canonical = meta.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${meta.path}`;
  let html = template;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeAttr(meta.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeAttr(canonical)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${escapeAttr(meta.ogImage)}" />`
  );

  // Add canonical link right before </head>
  html = html.replace(
    /<\/head>/i,
    `    <link rel="canonical" href="${escapeAttr(canonical)}" />\n  </head>`
  );

  // Inject pre-rendered React markup inside #root
  html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  return html;
}

async function main() {
  const template = await fs.readFile(path.join(DIST, 'index.html'), 'utf8');
  const ssrEntry = pathToFileURL(path.join(SSR_DIR, 'entry-server.js')).href;
  const { getRoutes, renderRoute } = await import(ssrEntry);

  const routes = getRoutes();
  for (const meta of routes) {
    const appHtml = renderRoute(meta.path);
    const fullHtml = injectMeta(template, meta, appHtml);

    const outPath =
      meta.path === '/'
        ? path.join(DIST, 'index.html')
        : path.join(DIST, meta.path.replace(/^\//, ''), 'index.html');

    await fs.mkdir(path.dirname(outPath), { recursive: true });
    await fs.writeFile(outPath, fullHtml, 'utf8');
  }

  // Keep 404.html as a fallback for any unknown paths
  await fs.copyFile(path.join(DIST, 'index.html'), path.join(DIST, '404.html'));

  // Write sitemap.xml and robots.txt for Google & AI crawlers
  const today = new Date().toISOString().split('T')[0];
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${r.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${r.path}`}</loc>
    <lastmod>${today}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>
`;
  await fs.writeFile(path.join(DIST, 'sitemap.xml'), sitemapXml, 'utf8');

  const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
  await fs.writeFile(path.join(DIST, 'robots.txt'), robotsTxt, 'utf8');

  // Remove temporary SSR bundle
  await fs.rm(SSR_DIR, { recursive: true, force: true });

  console.log(`Pre-rendered ${routes.length} static HTML routes + sitemap.xml + robots.txt`);
}

main().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
