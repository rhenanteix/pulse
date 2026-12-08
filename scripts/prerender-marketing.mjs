/** Render the same React landing for people and crawlers; no bot-specific content. */
import fs from "node:fs/promises";
import path from "node:path";
import { createServer, loadEnv } from "vite";

const root = process.cwd();
const env = { ...loadEnv("production", root, ""), ...process.env };
const configuredUrl = env.ELOA_SITE_URL?.trim();
let origin = "";
if (configuredUrl) {
  const url = new URL(configuredUrl);
  if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new Error("ELOA_SITE_URL deve ser a origem pública, como https://seu-dominio.com, sem caminho ou credenciais.");
  }
  origin = url.origin;
}
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const vite = await createServer({ configFile: false, root, server: { middlewareMode: true, hmr: false, watch: null }, optimizeDeps: { noDiscovery: true, include: [] }, appType: "custom" });
try {
  const { renderMarketing, productTitle, productDescription, productFaqs, productModules, sales } = await vite.ssrLoadModule('/src/entry-marketing.tsx');
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', '@id': `${origin}/#organization`, name: 'Eloa', ...(origin ? {url: `${origin}/`, logo: `${origin}/eloa.svg`} : {}), email: sales.email, contactPoint: { '@type': 'ContactPoint', telephone: `+${sales.whatsapp}`, contactType: 'sales', availableLanguage: 'Portuguese', email: sales.email } },
      { '@type': 'SoftwareApplication', '@id': `${origin}/#software`, name: 'Eloa', applicationCategory: 'BusinessApplication', operatingSystem: 'Web', inLanguage: 'pt-BR', description: productDescription, ...(origin ? { url: `${origin}/`, screenshot: `${origin}/product/overview.jpg` } : {}), featureList: productModules.map(m=>m.name), publisher: {'@id':`${origin}/#organization`} },
      { '@type': 'WebPage', '@id': `${origin}/#webpage`, name: productTitle, description: productDescription, inLanguage:'pt-BR', ...(origin ? {url: `${origin}/`} : {}), about:{'@id':`${origin}/#software`} },
      { '@type': 'FAQPage', '@id': `${origin}/#faq`, mainEntity: productFaqs.map(f=>({'@type':'Question', name:f.question, acceptedAnswer:{'@type':'Answer',text:f.answer}})) }
    ]
  };
  const head = [
    `<meta name="robots" content="index,follow,max-image-preview:large" />`,
    `<meta name="theme-color" content="#4f46e5" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:site_name" content="Eloa" />`,
    `<meta property="og:title" content="${escape(productTitle)}" />`,
    `<meta property="og:description" content="${escape(productDescription)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escape(productTitle)}" />`,
    `<meta name="twitter:description" content="${escape(productDescription)}" />`,
    ...(origin ? [
      `<link rel="canonical" href="${escape(origin)}/" />`,
      `<meta property="og:url" content="${escape(origin)}/" />`,
      `<meta property="og:image" content="${escape(origin)}/product/social.jpg" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta property="og:image:alt" content="Eloa: sistema de gestão para clínicas com agenda, CRM e financeiro" />`,
      `<meta name="twitter:image" content="${escape(origin)}/product/social.jpg" />`,
    ] : []),
    `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');
  let html = await fs.readFile(path.join(root,'dist/index.html'),'utf8');
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escape(productTitle)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${escape(productDescription)}" />`)
    .replace('</head>', `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root" data-prerendered="true">${renderMarketing()}</div>`);
  await fs.writeFile(path.join(root,'dist/marketing.html'),html);
  const robots = `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /admin\nDisallow: /confirmar/\nDisallow: /triagem/\nDisallow: /p/\nDisallow: /tv/\n${origin ? `\nSitemap: ${origin}/sitemap.xml\n` : ''}`;
  await fs.writeFile(path.join(root,'dist/robots.txt'),robots);
  await fs.writeFile(path.join(root,'dist/sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${origin ? `<url><loc>${escape(origin)}/</loc></url>` : ''}</urlset>\n`);
  console.log(`Landing pré-renderizada: ${productModules.length} módulos, ${productFaqs.length} respostas e dados estruturados.`);
  if(!origin) console.warn('ELOA_SITE_URL não configurada: canonical, URLs sociais e entrada de sitemap aguardam o domínio público.');
} finally { await vite.close(); }
