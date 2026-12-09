# Site map and build order

A simple marketing site: the pages below, content from Sanity, two forms that email Edge Isle. Edge Isle signs off the homepage design and the case study page design before the rest is polished.

## Route map (final URLs)

| Route | Page |
|---|---|
| `/` | Home |
| `/about` | About |
| `/services` | Services hub |
| `/services/strategy-marketing-communications` | Strategy & Marketing Communications |
| `/services/creative-design-brand` | Creative Design & Brand Development |
| `/services/advertising-pr-digital` | Advertising, PR & Digital |
| `/services/events` | Events & Experiential Activations |
| `/services/events/golf-tournaments` | Golf Tournaments & Sports Events (sub-page) |
| `/services/branding-merchandise-production` | Branding, Merchandise & Production |
| `/services/content-photography-video` | Content, Photography & Video |
| `/work` | Work grid (filter by capability with `?filter=golf`) |
| `/work/[slug]` | Case study (e.g. `/work/namati-annual-report`) |
| `/merchandise` | Catalogue home (4 categories, 4 collections) |
| `/merchandise/[category]` | Category (`apparel`, `accessories`, `gifts-packs`, `display-spaces`) |
| `/merchandise/[category]/[product]` | Product |
| `/merchandise/quote` | Quote basket and quote form |
| `/start-a-project` | Multi-step project brief form (`?type=campaign` pre-selects a way to work) |
| `/contact` | Contact |
| `/ways-to-work` | Five engagement options |
| `/insights`, `/insights/[slug]` | Blog (hidden from nav until 4+ posts) |
| `/privacy`, `/terms` | Legal |
| `/thank-you/project`, `/thank-you/quote` | Thank-you pages |
| `not-found.tsx` | 404 with links to Work and Contact |

The slugs are proposals that follow the brief's examples. Confirm them with Vance before launch.

## Build order

1. Page skeletons for every route and the shared shell (done).
2. Homepage, to the design system.
3. Sanity Studio and content model, then the typed fetch layer.
4. Services, Work and case study pages.
5. Merchandise catalogue, quote basket and quote form.
6. Start a project form and Contact page.
7. About, Ways to work, Insights.
8. Legal pages, cookie consent and GA4 events.
9. SEO (metadata, JSON-LD, sitemap, robots) and the 301 redirect map.
10. QA against the acceptance criteria in `docs/brief.md`, and a short admin guide for Edge Isle staff.

Quality bar for every page: mobile PageSpeed 85+, LCP under 2.5s on 4G, WCAG 2.1 AA, checked at 360, 768, 1024 and 1440px.
