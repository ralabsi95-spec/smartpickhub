export function GET(context) {
  const site = context.site ?? new URL(context.url);
  const deploymentEnv = process.env.DEPLOYMENT_ENV;
  const isPreviewBuild = deploymentEnv
    ? deploymentEnv !== 'production'
    : process.env.CF_PAGES_BRANCH !== 'main';

  const body = isPreviewBuild
    ? ['User-agent: *', 'Disallow: /', ''].join('\n')
    : ['User-agent: *', 'Allow: /', '', 'Sitemap: ' + new URL('/sitemap.xml', site).href, ''].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
    },
  });
}
