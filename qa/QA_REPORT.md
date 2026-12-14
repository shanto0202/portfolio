# Portfolio QA report

Date: 15 December 2026 (Asia/Dhaka). Environment: Windows, Node 24.19.0, Astro 7.5.1, Playwright 1.66.0, installed Google Chrome in headless mode. Browser tests ran against the static production build through Astro preview on localhost.

| Gate | Result | Evidence |
| --- | --- | --- |
| Production static build | PASS | `npm run build`; homepage, four case studies, 404, robots and sitemap generated |
| Astro and TypeScript | PASS | `npm run check`: zero errors, warnings or hints |
| Automated browser suite | PASS | `npm test`: 31 passed |
| Homepage responsiveness | PASS | 360, 375, 768, 1024, 1440, 1920px; no horizontal overflow |
| Case-study responsiveness | PASS | All four pages at 360, 768 and 1440px; no horizontal overflow |
| Media | PASS | Every project screenshot loaded; nonempty alt text, dimensions, responsive WebP sources, lazy loading below the fold |
| Runtime and local links | PASS | No homepage page errors or failing local requests in tested sizes; all homepage local links and section anchors resolve |
| Keyboard | PASS | Skip link reaches main; header and work navigation reachable by Tab/Enter; visible focus checked |
| Contact | PASS | CTA hrefs match supplied Contra and LinkedIn profiles; Contra profile loaded HTTP 200 and displayed the owner's name and Message button |
| Project destinations | PASS | All four live demos loaded HTTP 200 in Chrome; supplied live/Contra URLs are preserved on cards and case studies |
| Brief template | PASS | Clipboard success, live feedback, and selectable/focused fallback for denied clipboard permission |
| JavaScript unavailable | PASS | Mobile navigation, project links and contact remain usable; enhancement button stays hidden |
| Reduced motion | PASS | Smooth scrolling and image transitions disabled under reduced-motion preference |
| Automated accessibility | PASS | axe WCAG A/AA rule tags: zero violations on homepage and all four case studies at 1440px; homepage also checked at 360px |
| Metadata and assets | PASS | Descriptive title/description, Open Graph/Twitter image, 1200 × 630 sharing asset, SVG favicon and custom 404 |
| Copy and visual review | PASS | Homepage and case-study screenshots reviewed; mobile section heading adjusted; confusing decorative location arrow removed |
| Firefox, Safari, physical devices | NOT TESTED | Chrome viewport emulation was available; other browser engines/devices were not exercised |
| Screen-reader audit / real traffic CWV | NOT TESTED | No claim of complete accessibility certification or field performance scores |
| Production hosting and message exchange | NOT TESTED | Website has not been published; no message was sent to any profile |

## Asset and content verification

Real screenshots were captured from the owner's four supplied demos. The 1440px WebP images are about 31–98 KB each; smaller variants are included. Heavy demo code, 3D models and iframes are not embedded. Archivo is self-hosted, with the font license and model screenshot attribution documented in `THIRD_PARTY_NOTICES.md`.

The live demos' sample data, memberships, commerce and railway flows are described as concepts. No real bookings, client outcomes, ratings or endorsements are claimed. The demo inspection did not submit forms, buy anything or create tickets.

Fiverr returned HTTP 403 with a human-verification page. The handle is retained in content data, but the URL is `null` and no clickable Fiverr button is shown. LinkedIn uses the exact user-supplied destination; full profile access may depend on LinkedIn sign-in. No profile photo was supplied.

## Review artifacts and remaining inputs

Screenshots in `qa/screenshots/`: homepage at 360/768/1440px and all four case-study pages at 1440px. Native clipboard text was verified after normalizing Windows CRLF line endings.

The user authorized the public source repository at https://github.com/shanto0202/portfolio. Before website publication, review the finished design and content and choose hosting/the final public origin. Set `SITE_URL` for deployment. A profile photo and independently verified Fiverr URL are optional future additions.
