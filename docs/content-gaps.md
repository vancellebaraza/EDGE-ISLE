# Content gaps and open questions

Things we don't have yet. **Never fill these with invented content.** Build the CMS field, leave it empty or `[DRAFT]` in development, and keep this list current. Items marked ⛔ in other docs point here.

## Owed by Edge Isle (from the brief's asset checklist)

| # | Item | Blocks | Status |
|---|---|---|---|
| 1 | Logo in SVG and white-reversed versions | Header, dark bands | ✅ Done: vector SVGs (full colour, reversed, mark) extracted from the master artwork PDF into `brand/`. Ask the designer to confirm them, and to supply a proper one-colour (mono) version. |
| 2 | 40+ high-res event and golf photos across the 6 case studies | Home, Work, Golf, hero | ☐ Biggest timeline risk |
| 3 | Merchandise photos, plain and branded, per product | Catalogue | ☐ |
| 4 | Merchandise details: colours, sizes, branding methods, MOQ, lead times | Product pages | ☐ |
| 5 | Client logos **with written permission** | Logo wall | ☐ |
| 6 | 3–5 testimonials with name, title, organisation and permission | Home testimonials | ☐ |
| 7 | Case study facts (challenge, what was done, results, dates) for Fusion Capital, National Cancer Institute, Toolkit iSkills, Maridady Motors, Namati, Peace Golf Tournament | Work | ☐ |
| 8 | Founder photo (high-res) and 80-word bio | About | ☐ An interim low-res photo was taken from the 2020 profile |
| 9 | Social media handles and links (which platforms?) | Footer, schema `sameAs` | ☐ |
| 10 | Domain registrar + current hosting logins | Redirects, DNS, launch | ☐ |
| 11 | Optional 30-second hero video | Hero | ☐ Poster image used until then |

## Copy the brief refers to but didn't include

The brief cites a **"2025 Agency Profile"** and a **"2025 portfolio deck"**. We only received the 2020 company profile, which is out of date. Ask for both 2025 documents. They should contain:

- Body copy for the **Think / Create / Deliver** columns (Home §3)
- The **7-phase golf tournament framework**, tournament formats and sponsor visibility details (Golf page)
- Descriptions for the **five ways to work** (Single project, Branding & production, Campaign, Event & activation, Ongoing support)
- Descriptions for the **five-step process** (Discover, Strategise, Create, Execute, Evaluate)
- Service page intros and FAQs (draft them with Edge Isle; don't publish unreviewed)

## Questions for Mark / Edge Isle

1. **Stats check:** "25+ events planned and delivered" and "25+ golf events in five years" are the same number. Does "events" mean all events, including golf? If golf alone is 25+, the all-events figure is probably higher. Please confirm both numbers.
2. **Brand orange:** the brief says `#F15A22`. The master logo PDF renders as `#F1481D` (likely a CMYK-to-RGB conversion difference). The site and the extracted logo files use `#F15A22`. Please confirm.
3. **Office hours** for the contact page and the LocalBusiness schema.
4. **Map pin** for Milestone Building, Ridgeways (Google Maps link).
5. **KES budget bands** for the forms (proposed: under 250k · 250k–500k · 500k–1M · 1M–3M · 3M+ · not sure yet). Until Edge Isle confirms them, and the "how you heard about us" options, the Start a project form uses free-text fields for both.
6. **Branding methods** offered (embroidery, screen print, DTF, sublimation, laser engraving…?).
7. **Newsletter** in phase 1: yes or no? Brevo or Mailchimp?
8. **Response-time promise** in auto-replies: is "within 1 business day" OK?
9. **Canonical host:** `edgeisle.co.ke` or `www.edgeisle.co.ke`?
10. **Old WordPress demo pages** (lorem posts, fake testimonials): 301 them to the homepage, or return 410 Gone?
11. **Privacy policy and terms:** we'll draft them in line with the Kenya Data Protection Act 2019. Edge Isle should have them reviewed by their lawyer before launch.
12. **Hero headline:** go with the recommended option 1 ("One team. From first idea to final photo.")?

## Added during the page skeleton

Every place the skeleton shows a `[CONTENT NEEDED: ...]` note or a `MediaSlot` maps to one of the rows above, plus these new items:

13. **Golf band photography:** the homepage parallax needs three layers (background, mid, and a transparent-PNG foreground) of real golf photography. Until then it shows three grey labelled blocks. The brief gives no copy for the band, so it currently holds only the heading "Golf and events", the two approved golf stats and a link to the Golf page. Confirm or supply band copy.
14. **Partner footnote placement:** the brief says "on relevant pages" but doesn't name them. The skeleton shows it on Events, Golf, Branding/Merchandise/Production and Content/Photography/Video. Confirm.
15. **Merchandise slugs:** product slugs are derived from the brief's product names (`polo-shirts`, `golf-shirts`, `t-shirts`, `hoodies`, `jackets`, `caps`, `bags`, `umbrellas`, `water-bottles`, `notebooks`, `executive-gift-sets`, `delegate-packs`, `welcome-packs`, `roll-up-banners`, `teardrop-flags`, `signage`, `office-branding`, `vehicle-branding`). These are proposals, and the brief lists product _types_, so Edge Isle needs to say which real products to publish.
16. **Collection membership:** which products belong to Golf Day Kit, Conference Delegate Pack, Staff Onboarding Pack and Corporate Year-End Gifts.
17. **Case study capability tags and "related services"** for each of the six launch case studies (drives the Work filter). Falls under item 7 but is called out because the filter can't be tested without it.
18. **Thank-you page wording** for the project and quote confirmations (reference number layout, response-time promise; see question 8).
19. **Cloudflare account and cache:** Cloudflare will build from GitHub, so an Edge Isle-owned Cloudflare account (`info@edgeisle.co.ke`) is needed. Also confirm whether time-based refresh of Sanity content is acceptable without an incremental cache: on Workers, pages may then render on every request instead of being cached.

## Things the 2020 profile says that must NOT appear on the site

Old phone numbers (0724 75 77 16, +254 768 367300), info@edgeislegroup.com, the Feruzi, Kiambu Road address, the old 4-service list (B2B Sales & Marketing is now part of Strategy & Marketing Communications), the "68% of consumers" statistic (unsourced), the stock photos, the navy/yellow/gradient graphics.
20. **Hero video and poster:** `/public/video/hero.mp4` (muted loop, <= 3 MB, 720p) and `/public/video/hero-poster.jpg` from real Edge Isle events. Until supplied the hero shows brand-graphic layers. Each parallax layer in `src/components/home/hero-layers/` can be swapped for a real photo.
21. **Card photos (shown nowhere in the UI, listed here on purpose):** cards render as compact typographic cards until a photo is supplied, then show it automatically (`MediaCard` takes an `image`). Needed: a 4:3 photo for each of the six launch case studies (Fusion Capital, National Cancer Institute, Toolkit iSkills, Maridady Motors, Namati, Peace Golf Tournament); a 1:1 photo for each of the four merchandise categories; a 1:1 plain and branded mock-up photo for each merchandise product. Service cards have no photo.

22. **Replace the temporary atmosphere images:** `public/images/atmosphere/event-stage.jpg` (homepage hero), `golf-fairway.jpg` (Golf band) and `studio-desk.jpg` (Services header, About intro) are temporary AI-generated backgrounds. Replace them with real Edge Isle photos, keeping the same file names. They must not be used on case studies, team or product pages.

23. **Old-site stock photos:** `public/images/old-site/` holds stock photos downloaded from the old edgeisle.co.ke site: `s021.jpg` (Strategy card), `4-scaled.jpg` (Creative Design card), `s026.jpg` (Advertising, PR & Digital card) and `9-scaled.jpg` (About page background). The other four files (`s025.jpg`, `s027.jpg`, `8.jpg`, `2-scaled.jpg`) are downloaded but not used. They are temporary: replace them with Edge Isle's own photos, and confirm the licence with the client before launch. The Events and Branding, Merchandise & Production cards still have no photo.
