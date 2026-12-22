// Después de compilar: escribe un HTML por página (con su título, descripción y datos) y el mapa del sitio.
import { readFileSync, writeFileSync } from 'node:fs';
import { render, SEO, SITE, pathOf, PHONE, SERVICES } from '../dist-ssr/prerender.js';

const template = readFileSync('dist/index.html', 'utf8');
const attr = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

const business = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE}/#negocio`,
  name: 'Graphix Glow',
  url: `${SITE}/`,
  logo: `${SITE}/brand/monograma.webp`,
  image: `${SITE}/brand/og.jpg`,
  description: SEO[''].description,
  telephone: PHONE.replace(/\s/g, ''),
  areaServed: ['México', 'Colombia', 'Latinoamérica'],
  founder: { '@type': 'Person', name: 'Jesús Riaño' },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Servicios',
    itemListElement: SERVICES.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title } })),
  },
};

const page = async id => {
  const { title, description } = SEO[id];
  const url = SITE + pathOf(id);
  const set = (html, pattern, value) => {
    if (!pattern.test(html)) throw new Error(`Falta ${pattern} en index.html`);
    return html.replace(pattern, (_, start, end) => start + attr(value) + end);
  };
  let html = template;
  html = set(html, /(<title>)[^<]*(<\/title>)/, title);
  html = set(html, /(name="description" content=")[^"]*(")/, description);
  html = set(html, /(rel="canonical" href=")[^"]*(")/, url);
  html = set(html, /(property="og:url" content=")[^"]*(")/, url);
  html = set(html, /(property="og:title" content=")[^"]*(")/, title);
  html = set(html, /(property="og:description" content=")[^"]*(")/, description);
  const json = JSON.stringify(business).replace(/</g, '\\u003c');
  const body = await render(id);
  return html
    .replace('</head>', () => `<script type="application/ld+json">${json}</script>\n</head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
};

const ids = Object.keys(SEO);
for (const id of ids) writeFileSync(`dist/${id || 'index'}.html`, await page(id));

const missing = (await page(''))
  .replace(/<title>[^<]*<\/title>/, '<title>Página no encontrada | Graphix Glow</title>')
  .replace(/<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex" />');
writeFileSync('dist/404.html', missing);

writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ids.map(id => `  <url><loc>${SITE + pathOf(id)}</loc></url>`).join('\n')}
</urlset>
`);
console.log(`Prerender: ${ids.length} páginas + 404 + sitemap.xml`);
