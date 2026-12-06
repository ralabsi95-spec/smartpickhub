export function GET(context) {
  const site = context.site ?? new URL(context.url);
  // Indexing is enabled only for an explicitly designated production build.
  // Preview and local builds remain disallowed, regardless of their hostname.
  const isProductionBuild =
    process.env.DEPLOYMENT_ENV === 'production' ||
    process.env.CF_PAGES_BRANCH === 'main';

  const body = isProductionBuild
    ? `User-agent: *\\nAllow: /\\n\\nSitemap: ${new URL('/sitemap.xml', site).href}\\n`
    : 'User-agent: *\\nDisallow: /\\n';

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
    },
  });
}
