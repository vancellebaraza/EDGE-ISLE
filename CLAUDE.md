# Edge Isle Group website: rules for the coding agent

You are building the website for **Edge Isle Group** (edgeisle.co.ke), a Nairobi marketing and communications agency. It is a simple marketing site. The client brief is the source of truth. Read, in order: `docs/brief.md`, `docs/build-plan.md` (route map), `docs/design-system.md`, `docs/content-model.md`, `docs/integrations.md`, `docs/content-gaps.md`, `docs/design-references.md`.

## 1. Content rules (non-negotiable)

- **Do not invent facts.** Use only the services, clients, stats, case studies, partners and contact details in `docs/brief.md`. If something is missing, show a `[CONTENT NEEDED: ...]` note (`ContentNeeded`) and add it to `docs/content-gaps.md`. Never fill a gap by guessing.
- **Partners are not clients.** NCIC, National Lands Commission, Infinix, University of Nairobi and Ashden Awards only appear under "Partners on our projects".
- **No lorem ipsum. Stock photography only as temporary filler.** Old-site stock photos are allowed for now as temporary fillers in `public/images/old-site/`, to be replaced with Edge Isle's own photos. AI-generated atmosphere images stay in `public/images/atmosphere/`. Neither may be used on case studies, team or product pages. Where there is no photo, use `<MediaSlot>` (grey block labelled with the photo needed). Seed content lives only in the Sanity `development` dataset and every seeded string starts with `[DRAFT]`.
- **Brand name is "Edge Isle"** (two words) in copy, "Edge Isle Group Ltd" in legal text. Never "Edgleisle" or "Edgeise".
- **Contact details (only these):** Milestone Building, Ridgeways, Nairobi · info@edgeisle.co.ke · 0105 797 575 / +254 105 797 575 (phone and WhatsApp) · @edgeisle.
- The 2020 company profile is out of date. Where it conflicts with the brief, **the brief wins**.
- **Tagline:** "Your Image, Our Business." **Headline:** "One team. From first idea to final photo."
- Footer year comes from `new Date().getFullYear()`. Never hard-code it.

## 2. Stack (decided, don't change without asking)

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, TypeScript strict, React 19), `next` ≥ 16.4.5 |
| Styling | Tailwind CSS v4 (`@theme` tokens in `src/app/globals.css`), shadcn/ui restyled to the design system |
| Content | Sanity (Studio is a separate app in `/studio`). Fetch through `src/sanity/lib/fetch.ts`; pages refresh on a timer (`revalidate`), no webhook |
| Hosting | Cloudflare Workers via `@opennextjs/cloudflare`. **Cloudflare builds from GitHub**, so no local preview or deploy step |
| Forms | Server Actions + Zod + React Hook Form. Cloudflare Turnstile. Resend emails Edge Isle and sends the visitor an auto-reply |
| Quote basket | Zustand with `persist` (localStorage), no login |
| Analytics | GA4 behind a consent banner |
| Motion | `motion/react` for reveals and count-up, CSS for the rest. GSAP + Lenis only for the hero and Golf band parallax and the site-wide smooth scroll |
| Fonts | `next/font/google`: Barlow Condensed (headings), Inter (body) |
| Package manager | pnpm, Node 22.12+. On Windows, run everything inside WSL |

Do not add a database, auth, another state library, another component library or a page builder. No `middleware.ts`/`proxy.ts`: do redirects in `next.config.ts`.

## 3. How to work

- Keep `pnpm dev` running so Vance can watch changes at localhost:3000.
- For anything bigger than one file, list the files you will touch first. Read current Next 16, Sanity and Tailwind v4 docs (`node_modules/next/dist/docs/`) instead of relying on memory.
- UI work: use the matching `emilkowalski/skills` skill in `.claude/skills/` (buttons, focus, motion).
- **Parallax** (`parallax-scroll-effect` skill) is approved for **two places only**: the homepage hero (`src/components/home/hero.tsx`, layers in `hero-layers/`, optional `hero-video.tsx`) and the Golf band (`src/components/ui/parallax-scrolling.tsx` via `golf-band.tsx`, `next/dynamic`), which also slides over the pinned "What we do" section (`stacked-sections.tsx`). Both are static under `prefers-reduced-motion`. **Lenis** smooth scroll is approved site-wide: one instance in `components/site/smooth-scroll.tsx`, driven by the GSAP ticker, off under reduced motion. Don't add parallax or another Lenis elsewhere without asking.
- Keep `docs/content-gaps.md` current.

## 4. Code standards

- No `any`. Server Components by default; `'use client'` only for interactivity.
- **Empty content never breaks a page.** An empty CMS list hides its section in production and shows a `MediaSlot` or notice in development. No fake fallback copy.
- Contact details, stats and service names come from Sanity `siteSettings`, with `src/lib/constants.ts` as the typed fallback. Never hard-code them in components.
- Images: Sanity CDN loader (`auto=format`, explicit `sizes`) or pre-compressed WebP/AVIF in `public/images`. `priority` only on the hero image. Real `alt` text on every non-decorative image.
- Accessibility (WCAG 2.1 AA): landmarks, one `h1` per page, every `<section>` has `aria-labelledby`, visible focus rings, a skip link, keyboard-operable controls, `prefers-reduced-motion` respected. **Orange `#F15A22` is never body-size text on white.** Use it for buttons (black label), shapes and large headings.
- Mobile first: design at 360px, then 768, 1024, 1440. Budget: mobile PageSpeed 85+, LCP < 2.5s on 4G. No autoplay video on mobile.
- Server Actions validate with Zod on the server and verify Turnstile. Secrets only in `.env.local` (local) and Cloudflare dashboard variables (production). Never commit them; `.env.example` lists every variable.

## 5. Commands

```bash
pnpm dev                # dev server (keep running)
pnpm lint && pnpm typecheck && pnpm format:check
pnpm build              # next build
cd studio && pnpm dev   # Sanity Studio on :3333
```

## 6. Git

- Small commits with clear messages (`feat: services grid`, `fix: nav on mobile`).
- **No AI attribution:** no `Co-Authored-By` lines, no "Generated with" footers in commits or PRs.
- Never commit `.env*` (except `.env.example`), `.open-next/` or `.wrangler/`.
