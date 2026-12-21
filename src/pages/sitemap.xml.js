import catalogueData from '../data/products.json';

const xmlEscape = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&apos;',
})[character]);

export function GET({ site }) {
  const base = site ?? new URL('https://smartpickhub.pages.dev');
  const catalogue = [
    { path: '/', lastmod: null },
    { path: '/about/', lastmod: null },
    { path: '/guides/', lastmod: null },
    { path: '/affiliate-disclosure/', lastmod: null },
    { path: '/how-we-research/', lastmod: null },
    { path: '/contact/', lastmod: null },
    { path: '/privacy/', lastmod: null },
    { path: '/terms/', lastmod: null },
  ];

  // Preview contains draft routes for owner review; production contains approved routes only.
  const deploymentEnv = process.env.DEPLOYMENT_ENV;
  const isPreviewBuild = deploymentEnv
    ? deploymentEnv !== 'production'
    : process.env.CF_PAGES_BRANCH !== 'main';
  const guides = catalogueData.guides ?? [];
  for (const guide of guides) {
    if (!isPreviewBuild && (guide.publicationStatus !== 'published' || guide.editorialStatus !== 'Approved for publication')) continue;
    catalogue.push({
      path: `/guides/${guide.slug}/`,
      lastmod: guide.updatedAt ?? guide.publishedAt ?? null,
    });
  }

  const entries = catalogue.map(({ path, lastmod }) => {
    const lastmodTag = lastmod ? `<lastmod>${xmlEscape(lastmod)}</lastmod>` : '';
    return `  <url><loc>${xmlEscape(new URL(path, base).href)}</loc>${lastmodTag}</url>`;
  });

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
    '',
  ].join(String.fromCharCode(10));

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
    },
  });
}
