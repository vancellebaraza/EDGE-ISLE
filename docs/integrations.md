# Integrations, hosting and redirects

## Accounts: Edge Isle must own all of them

The brief says Edge Isle holds every login. Create these **under an Edge Isle email** (e.g. info@edgeisle.co.ke) and invite Vance as a member/admin. Don't build on personal accounts and transfer later.

| Service | Used for |
|---|---|
| Cloudflare | Workers hosting (builds from the GitHub repo), DNS, Turnstile, redirect rules |
| Sanity | CMS + hosted Studio (`edgeisle.sanity.studio`) |
| Resend | Transactional email from `@edgeisle.co.ke` |
| Google (Workspace or Gmail) | GA4, Search Console, Business Profile, Maps |
| Domain registrar | edgeisle.co.ke (⛔ need current registrar login) |

## Hosting

Cloudflare builds and deploys from GitHub on every push to `main`, so there is no local preview or deploy step. `wrangler.jsonc` and `open-next.config.ts` hold the Worker config. Public variables (`NEXT_PUBLIC_*`) must also be set as build variables in the Cloudflare dashboard.

## Content refresh (Sanity)

Pages fetch from Sanity through `src/sanity/lib/fetch.ts` with a time-based `revalidate` (start at 300 seconds). There is no webhook. A staff edit shows up on the site within one revalidate window.

> ⚠️ Time-based revalidation on Workers needs an incremental cache to hold the refreshed page. Confirm how Cloudflare is set up before relying on it (see `docs/content-gaps.md`).

## Environment variables (`.env.example`)

Local values go in `.env.local`. Production values are set in the Cloudflare dashboard (secrets as encrypted variables). See `/.env.example` for the full list.

## Forms (project brief and merchandise quote)

```
Client form (RHF + Zod) → Server Action
  1. Zod validate (server)          → field errors back to the form
  2. Turnstile verify (siteverify)  → reject bots
  3. Reference: EI-P-YYMMDD-XXXX (project) / EI-Q-YYMMDD-XXXX (quote), XXXX = random base32
  4. Resend → info@edgeisle.co.ke   (reply-to = visitor; logo attached for quotes)
  5. Resend → visitor auto-reply    (reference, summary, "we'll reply within 1 business day")
  6. redirect → /thank-you/project or /thank-you/quote (?ref=…)
```

- If the notification email fails, fail the submission with a friendly error. If only the auto-reply fails, log it and still succeed.
- Consent checkbox required on every form: "I agree to Edge Isle processing my details to respond to this enquiry, as described in the Privacy Policy".
- Hidden fields captured: `sourcePage`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `referrer` (read UTMs on first landing, keep in `sessionStorage`, include them in the notification email).
- Logo upload: ≤ 5 MB; PNG, JPG, SVG, PDF; check MIME and size on the server; attach to the notification email. Don't store files anywhere else.

### Project brief form fields (multi-step, from the brief)
1. **What do you need?** (multi): Strategy · Creative & Brand · Advertising/PR/Digital · Event or Activation · Golf Tournament · Merchandise · Content/Photo/Video
2. **How would you like to work?** (single): Single project · Campaign · Event · Branding & production · Ongoing support
3. **Details:** objective, target date, budget range (KES bands ⛔ confirm; proposed: under 250k · 250k–500k · 500k–1M · 1M–3M · 3M+ · not sure yet), audience size or quantity
4. **Contact:** name, organisation, role, email, phone/WhatsApp, how you heard about us (Referral · Google · LinkedIn · Instagram · Facebook · Event · Other)

### Quote form fields
Basket items (name, category, quantity, chosen colour/size/branding method), name, organisation, email, phone, delivery date, logo upload, notes, budget range, consent.

## Email (Resend)

- Verify `edgeisle.co.ke` in Resend (SPF, DKIM, and a DMARC record at minimum `p=none`). DNS is in Edge Isle's Cloudflare.
- From: `Edge Isle <hello@edgeisle.co.ke>`. Reply-to on notifications = the visitor.
- Templates: plain, branded with the logo (absolute URL to `/brand/edge-isle-logo.png`), readable without images.

## WhatsApp

Link format: `https://wa.me/254105797575?text=<urlencoded>`. Default message plus per-page messages:
- Default: "Hi Edge Isle, I'd like to talk about a project."
- Golf: "Hi Edge Isle, I'm planning a golf tournament and would like to talk."
- Product: "Hi Edge Isle, I'd like a quote for {product name}."
- Case study: "Hi Edge Isle, I saw your work on {case study} and would like something similar."

## Analytics and consent

- GA4 via `@next/third-parties/google`, loaded **only after consent**. Consent Mode v2 defaults all denied.
- Consent banner: Accept all / Reject / Settings. A "Cookie settings" link in the footer reopens it.
- Events: `form_submitted`, `quote_submitted`, `whatsapp_click`, `phone_click`, `email_click`.

## Images

- Sanity images: `@sanity/image-url` with `auto('format')`, served from `cdn.sanity.io` through a custom `next/image` loader.
- Local images in `public/images` are pre-optimised (WebP/AVIF, max 2400px wide).

## SEO

- Metadata from Sanity `seo` fields with sensible fallbacks; `metadataBase` = `NEXT_PUBLIC_SITE_URL`.
- JSON-LD: `Organization` + `LocalBusiness` (Edge Isle Group Ltd, Milestone Building, Ridgeways, Nairobi, KE, +254105797575, info@edgeisle.co.ke), `Product` (no `offers` in quote mode), `Article`, `BreadcrumbList`, `FAQPage`.
- Target searches, used naturally and never stuffed: event management company Nairobi · golf tournament organisers Kenya · corporate merchandise Nairobi · branding company Nairobi · PR agency Kenya.
- After launch: submit `sitemap.xml` in Search Console, link the Google Business Profile and update its address to Ridgeways.

## Redirect map (301), in `next.config.ts` `redirects()`

Taken from the live site's `wp-sitemap` (checked 7–8 Dec 2026). Re-check before launch.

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

**Subdomain `2020.edgeisle.co.ke/*` → `https://edgeisle.co.ke/`** is a Cloudflare **Redirect Rule** (dynamic, 301), not Next. Same for `www` → apex (or the reverse; pick one canonical host and match `NEXT_PUBLIC_SITE_URL`).

Next.js `redirects()` with `permanent: true` returns 308, not 301. The brief asks for 301, so use `statusCode: 301` on each entry.

## Security and uptime

- Cloudflare: SSL Full (strict), Always Use HTTPS, WAF managed rules on.
- Security headers in `next.config.ts` `headers()`: CSP (allow GA, Turnstile, Sanity CDN, Google Maps embed, wa.me), `X-Content-Type-Options`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`.
- Uptime monitoring that alerts info@edgeisle.co.ke (Cloudflare Health Check or UptimeRobot/Better Stack; Edge Isle picks).
- Content lives in Sanity (versioned history) and code in Git.
