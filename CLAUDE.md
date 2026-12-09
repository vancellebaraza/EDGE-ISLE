# Edge Isle Group website: rules for the coding agent

You are building the new website for **Edge Isle Group** (edgeisle.co.ke), a Nairobi marketing and communications agency. The client brief is the source of truth. This file tells you how to build it.

Read these before writing any code, in this order:

1. `docs/brief.md`: the client's developer brief. Every page, stat, service and rule comes from here.
2. `docs/build-plan.md`: the milestones. Work on **one milestone at a time**, in order.
3. `docs/design-system.md`: colours, type, layout, components and motion.
4. `docs/content-model.md`: Sanity schemas, approved copy, and how empty content behaves.
5. `docs/integrations.md`: forms, email, leads sheet, analytics, deploy and redirects.
6. `docs/content-gaps.md`: what Edge Isle still owes us and the open questions. Never fill a gap by guessing.
7. `docs/design-references.md`: the reference sites the client sent, and what to take from each.

---

## 1. Non-negotiable content rules

- **Do not invent facts.** Use only the services, clients, stats, case studies, partners and contact details in `docs/brief.md`. If something is missing, leave a CMS field for it and add it to `docs/content-gaps.md`.
- **Partners are not clients.** NCIC, National Lands Commission, Infinix, University of Nairobi and Ashden Awards only ever appear under "Partners on our projects".
- **No stock photography and no lorem ipsum on the live site.** While building, use the `<MediaSlot>` placeholder (a grey block labelled with what photo goes there), never a stock image. Seed content lives only in the `development` dataset and every seeded string starts with `[DRAFT]`.
- **Brand name is "Edge Isle"** (two words) in copy and "Edge Isle Group Ltd" in legal text. Check spelling on every page. The old site had "Edgleisle" and "Edgeise".
- **Contact details (only these):** Milestone Building, Ridgeways, Nairobi · info@edgeisle.co.ke · 0105 797 575 / +254 105 797 575 (phone and WhatsApp) · @edgeisle.
- The company profile PDF is from 2020 and out of date (old phone numbers, old email, Feruzi address, old service list). Where it conflicts with the brief, **the brief wins**.
- **Tagline:** "Your Image, Our Business." **Recommended headline:** "One team. From first idea to final photo."
- Footer year comes from `new Date().getFullYear()`. Never hard-code it.

## 2. Stack (decided, don't change without asking)

| Layer | Choice | Notes |
|---|---|---|
| Framework | **Next.js 16** (App Router, TypeScript strict, React 19) | Keep `next` at ≥16.4.5 so the OpenNext adapter accepts it. |
| Styling | **Tailwind CSS v4** (CSS-first `@theme` tokens) | Tokens in `src/app/globals.css`. No CSS-in-JS. |
| UI primitives | **shadcn/ui** (Radix based), in `src/components/ui` | Restyle to the design system. Don't ship default shadcn looks. |
| CMS | **Sanity** (`sanity` v6 Studio + `next-sanity` v13) | The Studio is a **separate app in `/studio`**, deployed with `sanity deploy` to `edgeisle.sanity.studio`. Don't embed it in the Next app: it bloats the Worker bundle. |
| Hosting | **Cloudflare Workers via `@opennextjs/cloudflare`** | Not vinext (still experimental). Not `next-on-pages` (deprecated). |
| Cache | OpenNext R2 incremental cache + D1 tag cache | Needed for ISR and Sanity webhook revalidation. See `docs/integrations.md`. |
| Forms | Server Actions + Zod + React Hook Form | Spam protection with **Cloudflare Turnstile**. |
| Email | **Resend** (domain verified on edgeisle.co.ke) | Notification email to Edge Isle plus an auto-reply to the visitor. |
| Leads | **Google Sheet** owned by Edge Isle, written through a Google Apps Script web app | No database of personal data in our stack. |
| Quote basket | Client state (Zustand with `persist`, localStorage) | No login. |
| Analytics | **GA4** behind a consent banner (Consent Mode v2) | Events listed in `docs/integrations.md`. |
| Motion | **Motion** (`motion/react`) for reveals and count-up. CSS for the rest | Subtle only. No sliders, no scroll-jacking, no global smooth scroll. |
| Fonts | `next/font/google`: **Barlow Condensed** (headings), **Inter** (body) | Two families max. |
| Package manager | **pnpm** | Node **22.12+** (Sanity needs it). On Windows, work inside WSL: OpenNext doesn't fully support Windows. |

Do not add a database, auth, a state library other than Zustand, a component library other than shadcn, or a page builder.

## 3. Project layout

```
/                       Next.js app (the website)
├─ src/app/             routes (App Router)
│  ├─ (site)/           public pages share one layout: header, footer, WhatsApp button, sticky CTA
│  ├─ api/revalidate/   Sanity webhook → revalidateTag
│  ├─ icon.svg, favicon.ico, apple-icon.png, opengraph-image.png   ← from /brand
│  ├─ sitemap.ts, robots.ts
│  └─ globals.css       Tailwind v4 @theme tokens
├─ src/components/ui/   shadcn primitives (restyled)
├─ src/components/      site components (sections, cards, forms)
├─ src/lib/             utils, constants (contact details, stats), analytics, whatsapp links
├─ src/sanity/          client, GROQ queries, image URL builder, generated types
├─ src/actions/         server actions (project brief, quote, newsletter)
├─ public/brand/        logo SVGs/PNGs  ← from /brand
├─ public/images/       local images (WebP/AVIF, already compressed)
├─ studio/              Sanity Studio (own package.json, schemas, desk structure)
├─ brand/  assets/      original assets from the handover zip (move them in M0, then delete these folders)
├─ docs/                brief and planning docs (keep, update as you go)
├─ open-next.config.ts, wrangler.jsonc, next.config.ts
└─ CLAUDE.md
```

URLs must match the brief exactly: `/services/events`, `/services/events/golf-tournaments`, `/work/namati-annual-report`, `/merchandise/apparel`, and so on. The full route list is in `docs/build-plan.md`.

## 4. How to work

- **Run the dev server first and keep it running** (`pnpm dev`) so Vance can watch changes live. Don't stop it between tasks.
- **One milestone at a time.** Finish it, check it against its done criteria, then stop and report. Don't start the next milestone unless told to.
- **Plan before code:** for anything bigger than one file, list the files you'll touch first.
- **Frontend work:** before building UI, check whether the `emilkowalski/skills` skills are installed (animation, buttons, interface craft). If they aren't, install them with `npx skills add emilkowalski/skills`, and use the matching skill for each component. The `emilkowalski/skills` skills are installed in `.claude/skills/`. The `parallax-scroll-effect` plugin skill is approved by Vance for **one place only: the homepage Golf & events band** (`src/components/ui/parallax-scrolling.tsx`, mounted from `src/components/home/golf-band.tsx`). Rules: `smoothScroll={false}` (no Lenis, no page-wide smooth scroll); load it with `next/dynamic` so GSAP ships only on the homepage; layers are labelled grey placeholder blocks until Edge Isle supplies golf photography (never demo image URLs); under `prefers-reduced-motion` it shows its final static state. Don't mount it anywhere else without asking.
- Read current docs instead of relying on memory for Next 16, OpenNext, Sanity v6 and Tailwind v4 APIs. They change often.
- After each milestone, update `docs/content-gaps.md` if you found new gaps, and tick the milestone in `docs/build-plan.md`.

## 5. Code standards

- TypeScript strict, no `any`. Generate Sanity types with `sanity typegen` and use them.
- Server Components by default. `'use client'` only for interactivity (forms, basket, menu, filters, count-up).
- Every data fetch goes through `src/sanity/lib/fetch.ts`, with cache tags per document type (e.g. `caseStudy`, `product`) so the webhook can revalidate precisely.
- **Empty content never breaks a page.** If a CMS list is empty, the section is hidden (production) or shows a `MediaSlot`/notice (development only). No fake fallback copy.
- All contact details, stats and service names that the brief fixes live in **Sanity `siteSettings`**, with `src/lib/constants.ts` only as a typed fallback. Never hard-code them inside components.
- Images: Sanity images through the Sanity CDN loader (`@sanity/image-url`, `auto=format`, explicit `sizes`). Local images pre-compressed WebP/AVIF. `priority` only on the hero image. Every image needs real `alt` text (a required field in Sanity for non-decorative images).
- Accessibility (WCAG 2.1 AA): semantic landmarks, one `h1` per page, visible focus rings, a skip link, keyboard-operable menu, filters and basket, `prefers-reduced-motion` respected everywhere. **Orange (#F15A22) is never used for body-size text on white.** It fails contrast. Use it for buttons with black or white bold text at 18px+, for shapes and for large headings.
- Mobile first: design and test at **360px** first, then 768, 1024 and 1440.
- Performance budget: mobile PageSpeed **85+** and LCP **< 2.5s on 4G** for Home, one service page and the catalogue. No autoplay video on mobile (poster image instead). Keep first-load client JS small: no animation library on pages that don't need it.
- Server Actions validate with Zod on the server, verify Turnstile, rate-limit by IP (Cloudflare rate-limit binding or a simple KV counter), and return typed results. Never trust the client.
- Secrets only in `.dev.vars` (local) and Wrangler secrets (production). Never commit them. `.env.example` lists every variable.
- Don't use `middleware.ts` / `proxy.ts`. Node middleware isn't supported by OpenNext yet. Do redirects in `next.config.ts` `redirects()` and Cloudflare redirect rules.

## 6. Commands

```bash
pnpm dev              # Next dev server (keep running)
pnpm build            # next build
pnpm preview          # opennextjs-cloudflare build && preview (Workers runtime, run before every deploy)
pnpm run deploy       # opennextjs-cloudflare build && deploy ("run" is required: plain `pnpm deploy` is a built-in pnpm command)
pnpm cf-typegen       # wrangler types → cloudflare-env.d.ts
pnpm lint && pnpm typecheck
cd studio && pnpm dev # Sanity Studio on :3333
cd studio && pnpm typegen   # sanity schema extract && sanity typegen generate
cd studio && pnpm run deploy   # sanity deploy (hosted Studio)
```

## 7. Git

- Small commits with clear messages (`feat: case study template`, `fix: basket quantity on mobile`).
- **No AI attribution:** no `Co-Authored-By` lines, no "Generated with" footers in commits or PRs.
- Never commit `.dev.vars`, `.env*` (except `.env.example`), `.open-next/` or `.wrangler/`.

## 8. Definition of done for the whole site

The acceptance criteria at the end of `docs/brief.md`, plus:

- `pnpm lint`, `pnpm typecheck` and `pnpm preview` pass with no errors.
- Lighthouse mobile 85+ on Home, `/services/events` and `/merchandise`. Accessibility 95+.
- Both forms tested end to end: email arrives, sheet row added, auto-reply with reference number received, Turnstile blocks a bot test.
- Every old URL in `docs/integrations.md` redirects with a 301.
- A non-developer can add a case study and a product in the Studio and see them live within a minute (webhook revalidation working).
