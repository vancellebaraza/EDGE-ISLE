# Redirects

Permanent (301) redirects from the old edgeisle.co.ke website, so old links and Google results don't hit a 404. They live in `OLD_SITE_REDIRECTS` in `next.config.ts`. To add one, add a row there and a row here.

| Old address | New page | Why |
|---|---|---|
| `/services/advertisingbranding` | `/services/advertising-pr-digital` | Advertising is part of Advertising, PR & Digital. (Branding also relates to Creative Design & Brand Development; we picked the advertising match.) |
| `/services/b2b-sales-marketing-services` | `/services/strategy-marketing-communications` | B2B Sales & Marketing is now part of Strategy & Marketing Communications. |
| `/services/digital-marketing-strategy` | `/services/strategy-marketing-communications` | Strategy service. |
| `/services/public-relations` | `/services/advertising-pr-digital` | PR is part of Advertising, PR & Digital. |
| `/corporate/contact` | `/contact` | Same page, new address. |

## Trailing slashes

The old site used trailing slashes (`/about/`, `/services/`, `/contact/`). `trailingSlash` is not set, so it defaults to `false`: Next.js sends `/about/` to `/about` with its own built-in redirect (a single hop). `/about`, `/services` and `/contact` are real pages, so there is no loop and no extra redirect is needed. The same applies to the old addresses above: `/services/public-relations/` also matches. Don't set `trailingSlash: true` without revisiting this.

## Not covered yet

Old WordPress demo pages (lorem posts, fake testimonials): 301 to the homepage or return 410? See `docs/content-gaps.md` question 10. Other old addresses (blog posts, categories) are not mapped; add them here when we have the list.
