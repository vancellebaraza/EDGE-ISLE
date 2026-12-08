# Integrations, deploy and redirects

## Accounts: Edge Isle must own all of them

The brief says Edge Isle holds every login. Create these **under an Edge Isle email** (e.g. info@edgeisle.co.ke) and invite Vance as a member/admin. Don't build on personal accounts and transfer later.

| Service | Used for | Plan |
|---|---|---|
| Cloudflare | Workers hosting, DNS, R2, D1, Turnstile, redirect rules, rate limiting | Workers Paid recommended (higher bundle and CPU limits) |
| Sanity | CMS + hosted Studio (`edgeisle.sanity.studio`) | Free to start |
| Resend | Transactional email from `@edgeisle.co.ke` | Free to start |
| Google (Workspace or Gmail) | Leads Google Sheet + Apps Script, GA4, Search Console, Business Profile, Maps | Free |
| Domain registrar | edgeisle.co.ke | ⛔ need current registrar login |

## Environment variables (`.env.example`)

Local values go in `.dev.vars` (read by Wrangler/OpenNext preview) and `.env.local` (read by `next dev`). Production uses `wrangler secret put` for secrets and `vars` in `wrangler.jsonc` for public values. Workers Builds needs `NEXT_PUBLIC_*` at build time too.

See `/.env.example` for the full list.

## Forms pipeline (both forms)

```
Client form (RHF + Zod) → Server Action
  1. Zod validate (server)            → field errors back to the form
  2. Turnstile verify (siteverify)    → reject bots
  3. Rate limit by IP (5 per 10 min)  → friendly "try again shortly"
  4. Reference: EI-P-YYMMDD-XXXX (project) / EI-Q-YYMMDD-XXXX (quote), with XXXX = random base32
  5. Resend → info@edgeisle.co.ke  (reply-to = visitor; logo attached for quotes)
  6. POST → Google Apps Script web app → append row to "Leads" sheet
  7. Resend → visitor auto-reply (reference, summary, "we'll reply within 1 business day")
  8. redirect → /thank-you/project or /thank-you/quote (?ref=…)
```

- Steps 5 and 6 run with `Promise.allSettled`. If the sheet fails, the email still goes out (and the reverse), and the failure is logged (`console.error` → Workers Logs). Only fail the submission if **both** fail.
- Consent checkbox is required on every form ("I agree to Edge Isle processing my details to respond to this enquiry, as described in the Privacy Policy").
- Hidden fields captured: `sourcePage`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `referrer`. Read UTMs on first landing, store them in `sessionStorage`, and attach them on submit.
- Logo upload: ≤ 5 MB; PNG, JPG, SVG, PDF; check MIME and size on the server; send as an email attachment (base64). Don't store files anywhere else in phase 1.

### Project brief form fields (multi-step, from the brief)
1. **What do you need?** (multi): Strategy · Creative & Brand · Advertising/PR/Digital · Event or Activation · Golf Tournament · Merchandise · Content/Photo/Video
2. **How would you like to work?** (single): Single project · Campaign · Event · Branding & production · Ongoing support
3. **Details:** objective (textarea), target date, budget range (KES bands ⛔ confirm with Edge Isle; proposed: under 250k · 250k–500k · 500k–1M · 1M–3M · 3M+ · not sure yet), audience size or quantity
4. **Contact:** name, organisation, role, email, phone/WhatsApp, how you heard about us (select: Referral · Google · LinkedIn · Instagram · Facebook · Event · Other)

### Quote form fields
Basket items (name, category, quantity, chosen colour/size/branding method), name, organisation, email, phone, delivery date, logo upload, notes, budget range, consent.

### Leads sheet (Apps Script)
Edge Isle creates a Sheet with tabs `Projects` and `Quotes`, then a bound Apps Script web app (`Deploy → Web app → Execute as me, access: Anyone`). The script checks a shared secret (`LEADS_WEBHOOK_SECRET`) sent in the JSON body and appends a row. Columns: timestamp, reference, type, name, organisation, role, email, phone, services, way to work, objective, date, budget, quantity/items, notes, source page, UTM fields, referrer, status (blank, for Edge Isle to fill). Put the script source in `docs/apps-script/leads.gs` so it's versioned. Note: Apps Script answers POST with a 302 to googleusercontent.com. `fetch` follows it; treat any 2xx after redirect as success.

## Email (Resend)

- Verify `edgeisle.co.ke` in Resend (SPF, DKIM, and a DMARC record at minimum `p=none`). DNS is managed in Edge Isle's Cloudflare.
- From: `Edge Isle <hello@edgeisle.co.ke>`. Reply-to on notifications = the visitor.
- Build templates with React Email (`@react-email/components`): plain, branded with the logo (absolute URL to `/brand/edge-isle-logo.png`), and readable without images.

## WhatsApp

Link format: `https://wa.me/254105797575?text=<urlencoded>`. Default message plus per-page messages from `siteSettings.whatsappMessages`, e.g.:
- Default: "Hi Edge Isle, I'd like to talk about a project."
- Golf: "Hi Edge Isle, I'm planning a golf tournament and would like to talk."
- Merchandise / product: "Hi Edge Isle, I'd like a quote for {product name}."
- Case study: "Hi Edge Isle, I saw your work on {case study} and would like something similar."

Track a click as GA4 `whatsapp_click` with `{ page, placement }`.

## Analytics and consent

- GA4 via `@next/third-parties/google`, loaded **only after consent**. Consent Mode v2 defaults: `ad_storage`, `analytics_storage`, `ad_user_data`, `ad_personalization` = `denied`.
- Consent banner: Accept all / Reject / Settings (analytics, marketing). Store the choice for 6 months. A "Cookie settings" link in the footer reopens it.
- Events: `form_submitted` `{service[], way_to_work}`, `quote_submitted` `{items_count}`, `whatsapp_click`, `phone_click`, `email_click`, plus `generate_lead` for both forms. Mark the form and quote events as key events in GA4.
- Meta Pixel and LinkedIn Insight Tag: optional. Build them behind the "marketing" consent but leave them off until Edge Isle asks.

## Newsletter (optional, phase 1 if Edge Isle confirms)
Brevo API (`BREVO_API_KEY`, `BREVO_LIST_ID`), double opt-in, footer signup. ⛔ confirm whether they want it.

## Caching and revalidation (OpenNext on Workers)

`open-next.config.ts`: R2 incremental cache + D1 tag cache. No queue is needed while we only use on-demand `revalidateTag`.

```ts
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";
import d1NextTagCache from "@opennextjs/cloudflare/overrides/tag-cache/d1-next-tag-cache";

export default defineCloudflareConfig({
  incrementalCache: r2IncrementalCache,
  tagCache: d1NextTagCache,
});
```

`wrangler.jsonc` bindings: `NEXT_INC_CACHE_R2_BUCKET` (R2), `NEXT_TAG_CACHE_D1` (D1), `WORKER_SELF_REFERENCE` (service binding to itself), `ASSETS`, `nodejs_compat` flag, `observability.enabled: true`, plus an `env.staging` block. Check the current OpenNext caching docs for the D1 `revalidations` table setup and the populate step on deploy.

Sanity webhook (Studio → API → Webhooks): on create/update/delete of published docs, POST to `https://edgeisle.co.ke/api/revalidate` with a GROQ projection `{_type, "slug": slug.current}`, signed with `SANITY_REVALIDATE_SECRET`. The handler uses `parseBody` from `next-sanity/webhook` and calls `revalidateTag(_type)` (and `siteSettings`/`homePage` tags where relevant).

## Images

- Sanity images: `@sanity/image-url` builder with `auto('format')` and `fit('crop')`, served from `cdn.sanity.io`. Use a custom `next/image` loader for Sanity URLs, so we don't need Cloudflare Images.
- Local images in `public/images` are pre-optimised (WebP/AVIF, max 2400px wide).

## SEO

- Metadata from Sanity `seo` fields with sensible fallbacks; `metadataBase` = `NEXT_PUBLIC_SITE_URL`.
- JSON-LD: `Organization` + `LocalBusiness` (name Edge Isle Group Ltd, address Milestone Building, Ridgeways, Nairobi, KE, telephone +254105797575, email, sameAs socials, geo ⛔), `Product` (no `offers` in quote mode), `Article`, `BreadcrumbList`, `FAQPage`.
- Target searches (use them naturally in service page copy and meta, never keyword-stuffed): event management company Nairobi · golf tournament organisers Kenya · corporate merchandise Nairobi · branding company Nairobi · PR agency Kenya.
- After launch: submit `sitemap.xml` in Google Search Console, link the Google Business Profile, and update the GBP address to Ridgeways.

## Redirect map (301), in `next.config.ts` `redirects()`

Taken from the live site's `wp-sitemap` (checked 7–8 Dec 2026). Re-check before launch in case pages were added.

| Old URL | New URL |
|---|---|
| `/services/advertisingbranding/` | `/services/advertising-pr-digital` |
| `/services/b2b-sales-marketing-services/` | `/services/strategy-marketing-communications` (brief requirement) |
| `/services/digital-marketing-strategy/` | `/services/advertising-pr-digital` |
| `/services/public-relations/` | `/services/advertising-pr-digital` |
| `/services/` | `/services` |
| `/about/about/`, `/about/our-specialists/` | `/about` |
| `/about/gallery/`, `/dt_gallery/:path*` | `/work` |
| `/about/special-offers/` | `/ways-to-work` |
| `/testimonials/`, `/dt_testimonials/:path*` | `/about` (old testimonials are theme demo content; don't migrate them) |
| `/news/`, `/category/:path*`, `/tag/:path*` | `/insights` while it's live; `/` before that |
| `/:year(\\d{4})/:month(\\d{2})/:day(\\d{2})/:slug*` (old WP demo posts) | `/` |
| `/sample-page/` | `/` |
| `/corporate/contact` | `/contact` |
| `/wp-admin/:path*`, `/wp-login.php`, `/feed/:path*` | `/` (or 410 if Edge Isle agrees) |

**Subdomain `2020.edgeisle.co.ke/*` → `https://edgeisle.co.ke/`** is done as a Cloudflare **Redirect Rule** (dynamic, 301), not in Next. Same for `www.edgeisle.co.ke` → apex (or the reverse; pick one canonical host and keep it consistent with `NEXT_PUBLIC_SITE_URL`).

Next.js `redirects()` with `permanent: true` returns 308, not 301. The brief asks for 301, so use `statusCode: 301` on each entry.

## Uptime and security

- Cloudflare: SSL Full (strict), Always Use HTTPS, HSTS (after launch is stable), WAF managed rules on, Bot Fight Mode off for `/api/revalidate` (or skip it by path).
- Security headers in `next.config.ts` `headers()`: CSP (allow GA, Turnstile, Sanity CDN, Google Maps embed, wa.me links), `X-Content-Type-Options`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`.
- Uptime monitoring that alerts info@edgeisle.co.ke (e.g. a Cloudflare Health Check, or a free external monitor such as UptimeRobot or Better Stack). Edge Isle picks.
- Backups: content lives in Sanity (versioned history; also schedule `sanity dataset export` weekly via a GitHub Action into a private artifact). Code lives in Git. Leads live in the Google Sheet.
