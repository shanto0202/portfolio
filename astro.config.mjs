import { defineConfig } from 'astro/config';

const configuredSite = process.env.SITE_URL || process.env.URL || process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = configuredSite
  ? new URL(configuredSite.startsWith('http') ? configuredSite : `https://${configuredSite}`).origin
  : undefined;

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'never' },
});
