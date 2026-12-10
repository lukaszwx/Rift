import { editorialCopy } from '../src/data/editorial-copy.js';
// Pré-renderiza as páginas e seus metadados para crawlers e hosts estáticos.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { activeFlavors } from '../src/data/flavors.js';
import { createViews } from '../src/pages/views.js';

const origin = 'https://rift-beyond-the-can.ln620416.chatgpt.site';
const index = await readFile('dist/index.html', 'utf8');
const views = createViews(() => 'pt');
const pages = [
  { path: '/', file: 'index.html', page: 'home', title: 'Beyond the Can', description: 'RIFT — Beyond the Can. Oito universos, uma identidade. Explore oito identidades visuais em uma experiência independente de portfólio.', content: views.hero(activeFlavors[0]) + views.lineup() },
  { path: '/flavors', file: 'flavors/index.html', page: 'flavors', title: 'Sabores', description: 'Conheça os oito universos do RIFT. Oito sabores disponíveis, com galerias e páginas próprias.', content: views.lineup(true) },
  { path: '/experience', file: 'experience/index.html', page: 'experience', title: 'Experience', description: 'Atravesse os oito universos na jornada interativa opcional de RIFT.', content: views.hero(activeFlavors[0],true) },
  { path: '/about', file: 'about/index.html', page: 'about', title: 'Creative Case Study', description: 'Conheça o conceito, a direção artística, o processo, a tecnologia e os créditos do projeto independente RIFT.', content: views.about() },
  ...activeFlavors.map(flavor => ({ path: `/flavors/${flavor.slug}`, file: `flavors/${flavor.slug}/index.html`, page: 'detail', flavor, title: flavor.name, description: editorialCopy[flavor.id].story.pt, content: views.detail(flavor), social: flavor.art ? flavor.image : `/images/social-${flavor.id}.jpg` })),
  { path: '/404', file: '404.html', page: '404', title: '404', description: 'Você caiu na fenda errada. Encontre o caminho de volta ao RIFT.', content: views.notFound() },
];
const escape = value => String(value).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const csp = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; media-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'";

for (const page of pages) {
  const url = `${origin}${page.path === '/404' ? '/' : page.path}`;
  const social = `${origin}${page.social ?? '/images/social-original.jpg'}`;
  const metadata = `<meta http-equiv="Content-Security-Policy" content="${escape(csp)}">
<link rel="canonical" href="${url}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${social}">
<meta property="og:image:width" content="${page.flavor?.art?.sourceWidth ?? 1536}">
<meta property="og:image:height" content="${page.flavor?.art?.sourceHeight ?? 1536}">
<meta property="og:image:alt" content="${escape(page.flavor?.name ?? 'Monster Original — RIFT')}">
<meta name="twitter:card" content="summary_large_image">
<meta name="referrer" content="strict-origin-when-cross-origin">
${page.page === '404' ? '<meta name="robots" content="noindex">' : ''}`;
  let html = index.replace(/<title>.*?<\/title>/,`<title>RIFT — ${escape(page.title)}</title>`)
    .replace(/(name="description" content=")[^"]+/, `$1${escape(page.description)}`)
    .replace(/(property="og:title" content=")[^"]+/, `$1RIFT — ${escape(page.title)}`)
    .replace(/(property="og:description" content=")[^"]+/, `$1${escape(page.description)}`)
    .replace('</head>', `${metadata}</head>`)
    .replace('<div id="app"></div>', `<div id="app">${views.header(page)}<main id="content" tabindex="-1">${page.content}</main>${views.footer()}</div>`);
  if (page.flavor?.theme === 'ultra') html = html.replace('<body>', '<body class="light-world">');
  const destination = `dist/${page.file}`;
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, html);
}
const urls = pages.filter(page => page.page !== '404').map(page => `  <url><loc>${origin}${page.path}</loc></url>`).join('\n');
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
// Mantém links compartilhados antes da adoção das rotas do documento mestre.
for (const [legacy, canonical] of [['catalogo','flavors'], ...activeFlavors.map(flavor => [`sabores/${flavor.slug}`,`flavors/${flavor.slug}`])]) {
  const html = await readFile(`dist/${canonical}/index.html`,'utf8');
  await mkdir(`dist/${legacy}`,{recursive:true});
  await writeFile(`dist/${legacy}/index.html`,html);
}
