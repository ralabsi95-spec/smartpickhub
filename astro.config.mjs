import { defineConfig } from 'astro/config';

const productionSite = process.env.PUBLIC_SITE_URL ?? 'https://smartpickhub.pages.dev';
const previewSite = process.env.PREVIEW_SITE_URL ?? 'https://smartpickhub-preview.pages.dev';

// Production must be explicitly identifiable. This keeps local/CI/preview builds
// non-indexable by default, while allowing the production hostname to change
// without editing application source when the owner moves to a custom domain.
const isProductionBuild =
  process.env.DEPLOYMENT_ENV === 'production' ||
  process.env.CF_PAGES_BRANCH === 'main';
const isPreviewBuild = !isProductionBuild;

export default defineConfig({
  site: isPreviewBuild ? previewSite : productionSite,
  output: 'static',
});
