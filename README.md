# Shaharia Rahman Santo — Portfolio

Source repository: [shanto0202/portfolio](https://github.com/shanto0202/portfolio).

A static Astro + TypeScript portfolio for small businesses, founders and agencies. Includes an editorial homepage, four case-study pages, real optimized demo screenshots, Contra-first contact links, a copyable project brief, social metadata and a custom 404. No contact form, analytics or embedded 3D demos.

## Run locally

Use Node.js 24 LTS and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:4321. For the production version:

```sh
npm run check
npm run build
npm run preview
```

The static deployment files are generated in `dist/`. In a restricted environment, set `ASTRO_TELEMETRY_DISABLED=1` if Astro cannot create its per-user telemetry config.

## Edit

- `src/data/content.ts`: profile, project names and case studies, images, public URLs, contact destinations, services, process and optional package pricing.
- `pricing.showPackages` is `false`: the homepage uses “Request a quote.” Set it to `true` to display the stored package scopes and timeline conditions.
- `src/styles/global.css`: color tokens, type scale, layout and responsive rules.
- `src/pages/index.astro`: homepage layout. `src/pages/work/[slug].astro`: shared case-study layout.
- `public/images/`: 640, 960 and 1440px WebP screenshots. All full-size originals are 1440 × 1000; keep the image dimensions in `ProjectImage.astro` consistent if replacing them. Set a project's `image` to `null` for a text-led fallback.
- `public/social-preview.png` and `public/favicon.svg`: sharing image and site icon. To regenerate the sharing image, run the preview server after a build, edit `scripts/create-social.mjs`, then run `node scripts/create-social.mjs`.

The Fiverr destination is intentionally `null`: the public URL returned a human-verification page, so it could not be verified. Add it only after checking the correct public profile. No profile photo was supplied. Contact links use the provided Contra work profile, where visitors can choose Message; LinkedIn is the second option. No private email or phone number is published.

## Test

The tests use an installed Google Chrome browser via Playwright. Alternatively, install Chrome with `npx playwright install chrome`, or change the `channel` in `playwright.config.ts` to your supported browser. Then:

```sh
npm run build
npm test
```

The suite checks layout, overflow and image loading at 360/375/768/1024/1440/1920px; all case studies at 360/768/1440px; keyboard navigation; contact and local links; clipboard success/fallback; reduced motion; no-JavaScript use; automated axe accessibility; metadata, assets and the 404. Reports are local in `playwright-report/`; review screenshots and test scope are in `qa/`.

Optional screenshot refresh tools in `scripts/` use Python with Playwright and Pillow. They capture only the supplied public demos; captures stay out of Git. The production site has no Python requirement.

## Deploy after review

The project is ready for Netlify or Vercel. Import this repository with its root set to this folder, use Node 24, and set `SITE_URL` to the final public origin, for example `https://your-domain.com` (no path). The variable is public configuration, not a secret. `.env.example` documents it. No API keys are needed.

| Platform | Build command | Output |
| --- | --- | --- |
| Netlify | `npm run check && npm run build` | `dist` |
| Vercel | `npm run check && npm run build` | `dist` |

`netlify.toml` and `vercel.json` include the settings and basic security headers. Netlify's `URL` or Vercel's `VERCEL_PROJECT_PRODUCTION_URL` is used if `SITE_URL` is absent. For another static host, provide `SITE_URL` explicitly. Canonical URLs, absolute social-image URLs, robots and sitemap use the configured origin; local builds without one omit canonicals instead of publishing an invented domain. This setup targets deployment at the domain root, not GitHub Pages under a repository subpath.

Before publishing, review the content and final public domain. After deployment, check the live contact links, case-study routes and sharing preview. Hosting and domain costs are separate. Restore an earlier Git commit and redeploy for rollback. The website has not been deployed by this handoff.

See `THIRD_PARTY_NOTICES.md` for asset credits and `qa/QA_REPORT.md` for verification and remaining inputs.
