# Build plan

Work top to bottom. One milestone per session or prompt. Each milestone ends with its **Done when** checks passing and a short report (files changed, anything blocked, new content gaps). Tick the box when it's done.

The brief's own stages (Discovery → Design → Build → Testing → Launch) map onto these milestones. Edge Isle signs off the design at the end of M5 (homepage) and M7 (case study page).

---

## Route map (final URLs)

| Route | Page | Milestone |
|---|---|---|
| `/` | Home | M4–M5 |
| `/about` | About | M11 |
| `/services` | Services hub | M6 |
| `/services/strategy-marketing-communications` | Strategy & Marketing Communications | M6 |
| `/services/creative-design-brand` | Creative Design & Brand Development | M6 |
| `/services/advertising-pr-digital` | Advertising, PR & Digital | M6 |
| `/services/events` | Events & Experiential Activations | M6 |
| `/services/events/golf-tournaments` | Golf Tournaments & Sports Events (sub-page) | M6 |
| `/services/branding-merchandise-production` | Branding, Merchandise & Production | M6 |
| `/services/content-photography-video` | Content, Photography & Video | M6 |
| `/work` | Work grid (filter by capability with `?filter=golf`) | M7 |
| `/work/[slug]` | Case study (e.g. `/work/namati-annual-report`) | M7 |
| `/merchandise` | Catalogue home (4 categories, 4 collections) | M8 |
| `/merchandise/[category]` | Category (`apparel`, `accessories`, `gifts-packs`, `display-spaces`) | M8 |
| `/merchandise/[category]/[product]` | Product | M8 |
| `/merchandise/quote` | Quote basket and quote form | M9 |
| `/start-a-project` | Multi-step project brief form (`?type=campaign` pre-selects a way to work) | M10 |
| `/contact` | Contact | M10 |
| `/ways-to-work` | Five engagement options | M11 |
| `/insights`, `/insights/[slug]` | Blog (hidden from nav until 4+ posts) | M11 |
| `/privacy`, `/terms` | Legal | M12 |
| `/thank-you/project`, `/thank-you/quote` | Thank-you pages | M10 / M9 |
| `not-found.tsx` | 404 with links to Work and Contact | M12 |

The slugs above are proposals that follow the brief's examples (`/services/events`, `/merchandise/apparel`). Confirm them with Vance in M0 before routing.

---

## M0: Project setup and deploy pipeline ☐

The repo already holds `CLAUDE.md`, `docs/`, `brand/` and `assets/`, so `create-next-app` will refuse to run in place. Do this:

1. Scaffold in a temp folder: `pnpm create next-app@latest _scaffold --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-pnpm` (check `--help` if a flag was renamed), then move its contents (including dotfiles) into the repo root and delete `_scaffold`.
2. Add OpenNext: `pnpm add @opennextjs/cloudflare@latest` and `pnpm add -D wrangler@latest`. Create `wrangler.jsonc` and `open-next.config.ts` and add the `preview`, `deploy` and `cf-typegen` scripts, following the current Cloudflare OpenNext guide. Add `.open-next`, `.wrangler` and `.dev.vars` to `.gitignore`, and add `!.env.example` (the default `.env*` rule would otherwise ignore it).
3. Move brand assets: `brand/*.svg|png` → `public/brand/`; `brand/icon.svg`, `favicon.ico`, `apple-icon.png`, `opengraph-image.png` → `src/app/`; `assets/team/*` → `public/images/team/`. Delete the emptied `brand/` and `assets/` folders. Keep `docs/`.
4. Fonts with `next/font/google` (Barlow Condensed 600/700, Inter variable) and the Tailwind v4 `@theme` tokens from `docs/design-system.md`.
5. Init shadcn (`pnpm dlx shadcn@latest init`), base colour neutral, CSS variables on. Map shadcn variables to our tokens.
6. Prettier + `prettier-plugin-tailwindcss`, plus `typecheck` and `lint` scripts. Commit `.env.example` (see `docs/integrations.md`).
7. Deploy a placeholder page to a `*.workers.dev` URL with `pnpm run deploy` to prove the pipeline works.

**Done when:** `pnpm dev` shows a page in the brand fonts with the logo; `pnpm preview` runs in the Workers runtime; the workers.dev URL loads; favicon and OG image work.

## M1: Sanity Studio and content model ☐

1. Create the Studio in `/studio` (`pnpm create sanity@latest -- --template clean --typescript --output-path studio`). Use two datasets: `production` and `development`.
2. Build every schema in `docs/content-model.md`, with validation, previews, and a desk structure grouped as Site settings / Pages / Work / Merchandise / People & proof / Insights.
3. `siteSettings` singleton pre-filled with the brief's contact details, stats, tagline and nav.
4. Seed script (`studio/scripts/seed-dev.ts`) that fills the **development** dataset only: 6 case studies, 7 service pages, products across the 4 categories, testimonials, clients. Every text value starts with `[DRAFT]`, and no images are seeded (MediaSlot covers those).
5. In the Next app: `src/sanity/lib/client.ts`, `fetch.ts` (with tags), `image.ts`, queries, and generated types (`sanity typegen`).

**Done when:** the Studio runs on :3333 and shows all types; the seed fills `development`; a test page in Next lists the seeded case study titles with typed data.

## M2: Design system primitives ☐

Build the reusable pieces from `docs/design-system.md`: `Container`, `Section` (white/black/grey bands), `SwooshDivider` (traced from the logo's orange swoosh), `Button` (primary orange, secondary, ghost, on-dark variants), `Eyebrow`, `Heading`, `MediaSlot`, `Card` variants (service, case study, product), `Tag`, `StatNumber`. Add a dev-only `/dev/styleguide` route that renders all of them and returns 404 in production.

**Done when:** the styleguide renders every component at 360px and 1440px; contrast checks pass; keyboard focus is visible on every interactive element.

## M3: Site shell ☐

Header (logo, main menu: Services, Work, Merchandise, About, Contact, plus a "Start a project" button), mobile menu (accessible sheet), footer (stacked logo with tagline, links including Ways to work and Insights, contact block, socials, dynamic year, legal links), floating WhatsApp button (pre-filled message per page, see `docs/integrations.md`), and a sticky "Start a project" bar on mobile. Skip link and landmarks.

**Done when:** every page reaches an enquiry within two clicks; the menu works by keyboard and screen reader; WhatsApp opens `wa.me/254105797575` with the page's message.

## M4: Home, part 1 ☐

Hero (headline, supporting line, two CTAs; muted looping video on desktop if a `heroVideo` is set in Sanity, poster image otherwise and always on mobile), proof strip (6 stats from `siteSettings`, count-up once in view, static under reduced motion), Think / Create / Deliver columns, What we do (6 capability cards → service pages).

**Done when:** LCP element is the hero image or headline and < 2.5s on simulated 4G; count-up runs once; layout holds at 360px.

## M5: Home, part 2 ☐

Featured work (3 cards: Namati, National Cancer Institute, Maridady Motors, chosen through `homePage.featuredWork`), client logo wall (slow CSS marquee, paused on hover and under reduced motion, only `client.permissionToDisplay == true`), merchandise teaser (4 category tiles + Request a Quote), golf & events band, testimonials (2–3, only with permission), closing CTA ("Tell us your objectives" with form link and WhatsApp).

**Done when:** every section hides cleanly when its content is empty; **stop for homepage design sign-off from Edge Isle.**

## M6: Services ☐

Services hub (6 capabilities). One `servicePage` template: intro, what's included, relevant case studies (reference), related products or events, FAQ (accordion and FAQPage JSON-LD), enquiry CTA that pre-selects the service in the brief form. Golf sub-page adds: the 7-phase framework, tournament formats, sponsor visibility and golf portfolio. Partner footnote on the relevant pages.

**Done when:** all 7 service URLs render from Sanity; adding a FAQ in the Studio shows on the page after revalidation.

## M7: Work ☐

Work grid with capability filter (Events, Golf, PR, Design, Merchandise, Content) as accessible toggle buttons synced to `?filter=`. Case study template: client, challenge, what we did, results, gallery (lightbox, keyboard and swipe), related services, next and previous case, CTA. Client logo wall on `/work`.

**Done when:** filtering works without JS (links) and with JS (no reload); **stop for case study design sign-off.**

## M8: Merchandise catalogue ☐

Catalogue home (4 categories + collections: Golf Day Kit, Conference Delegate Pack, Staff Onboarding Pack, Corporate Year-End Gifts), category pages with collection filter, product page (gallery with plain and branded mock-up, description, colours, sizes, branding methods, MOQ, lead time, quantity + "Add to quote"). `purchaseMode` field supports `quote` now and `buy` later without a redesign. Product JSON-LD with **no price** in quote mode.

**Done when:** a product added in the Studio appears in its category and collections automatically.

## M9: Quote basket and quote form ☐

Zustand basket (persisted), header basket count, `/merchandise/quote` page (edit quantities, remove items), quote form (name, organisation, email, phone, delivery date, logo upload ≤ 5 MB PNG/JPG/SVG/PDF, notes, budget range, consent checkbox, Turnstile). Server action: validate → Turnstile → reference `EI-Q-YYMMDD-XXXX` → email Edge Isle (items table + logo attached) → append a row to the leads sheet → auto-reply with reference and items summary → redirect to `/thank-you/quote`. GA4 `quote_submitted`.

**Done when:** full end-to-end test passes on `pnpm preview`; the basket clears after submit; errors show inline and are announced to screen readers.

## M10: Start a project + Contact ☐

Multi-step form (4 steps from the brief, progress indicator, back/next, state kept between steps, per-step validation, `?service=` and `?type=` pre-select). Same pipeline as M9 with reference `EI-P-YYMMDD-XXXX`, UTM and source page captured into hidden fields. Contact page: details, WhatsApp, phone/email links, Google Map (lazy, click-to-load facade for performance), office hours, socials.

**Done when:** an enquiry lands in email + sheet with source/UTM columns filled; GA4 `form_submitted`.

## M11: About, Ways to work, Insights ☐

About: brand story, many-suppliers vs one-team comparison, values (Innovation, Passion, Trust, Team Work, Gratitude), leadership (Mark Macharia), five-step process (Discover, Strategise, Create, Execute, Evaluate), "Partners on our projects". Ways to work: 5 cards, each linking to `/start-a-project?type=…`, note "Scope and fees agreed per engagement". Insights: list and article template, with Article JSON-LD. **Nav and footer links to Insights appear only when 4+ posts are published**; below that the routes return 404.

**Done when:** all three pages render from Sanity; Insights visibility toggles automatically at 4 posts.

## M12: Legal, consent, analytics ☐

Privacy policy and terms (Kenya Data Protection Act 2019; content from Sanity `legalPage`, with a lawyer-review note in content-gaps), cookie consent banner (accept / reject / settings; GA only after consent, Consent Mode v2 defaults to denied), GA4 events: `form_submitted`, `quote_submitted`, `whatsapp_click`, `phone_click`, `email_click`. Custom 404.

**Done when:** no GA request fires before consent (check the network tab); every event shows in GA4 DebugView.

## M13: SEO ☐

`generateMetadata` on every route from Sanity SEO fields (with fallbacks), OG images, canonical URLs, JSON-LD (Organization, LocalBusiness with the Ridgeways address, Product, Article, BreadcrumbList, FAQPage), `sitemap.ts`, `robots.ts`, and the full 301 redirect map (`docs/integrations.md`).

**Done when:** Rich Results test passes for Home, a product and an article; every old URL returns 301 to the right page.

## M14: Caching, revalidation, production deploy ☐

OpenNext R2 incremental cache + D1 tag cache; `/api/revalidate` webhook (signature verified with `SANITY_REVALIDATE_SECRET`, revalidates by document-type tag); production Cloudflare account **owned by Edge Isle**; custom domain; Wrangler secrets; uptime monitoring alerting info@edgeisle.co.ke; staging environment (`wrangler.jsonc` `env.staging`).

**Done when:** publishing in the Studio updates the live page within a minute; staging and production both deploy from one command each.

## M15: QA and handover ☐

Run the full acceptance checklist in `docs/brief.md` and `CLAUDE.md` §8: devices (360/768/1024/1440, iOS Safari, Android Chrome), Lighthouse, axe scan, every form, every redirect, spelling of "Edge Isle" everywhere. Write `docs/admin-guide.md` (how to add a case study, product, testimonial, blog post; how to change stats and contact details) for the staff training session.

**Done when:** every acceptance box is ticked and the admin guide is written.
