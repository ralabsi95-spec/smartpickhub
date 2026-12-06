import { defineConfig } from 'astro/config';

const deploymentEnv = process.env.DEPLOYMENT_ENV;
const isPreviewBuild = deploymentEnv
  ? deploymentEnv !== 'production'
  : process.env.CF_PAGES_BRANCH !== 'main';

const productionSite = process.env.PUBLIC_SITE_URL ?? 'https://smartpickhub.pages.dev';
const previewSite = process.env.PREVIEW_SITE_URL ?? 'https://smartpickhub-preview.pages.dev';

export default defineConfig({
  site: isPreviewBuild ? previewSite : productionSite,
  output: 'static',
});
