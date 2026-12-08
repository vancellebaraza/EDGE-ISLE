# Content model (Sanity) and approved copy

Every repeating thing on the site is a Sanity document type, so new items appear in grids and filters automatically (brief requirement). Edge Isle staff must be able to add a case study, product or blog post with no developer.

## Shared objects

- `seo`: `metaTitle` (≤ 60 chars), `metaDescription` (≤ 160), `ogImage`, `noIndex`.
- `imageWithAlt`: image with hotspot + `alt` (**required** unless `decorative: true`) + `caption` + `credit`.
- `cta`: `label`, `kind` (`startProject` | `quote` | `whatsapp` | `internal` | `external`), `href`, `preselect` (service or way-to-work value).
- `faqItem`: `question`, `answer` (portable text, short).
- `richText`: portable text, with H2/H3, lists, links, `imageWithAlt` and a `callout` block.

## Singletons

### `siteSettings` (pre-fill with these brief values)

| Field | Value |
|---|---|
| `companyName` | Edge Isle Group Ltd |
| `brandName` | Edge Isle |
| `tagline` | Your Image, Our Business |
| `address` | Milestone Building, Ridgeways, Nairobi |
| `geo` | ⛔ ask Edge Isle for the map pin (don't guess coordinates) |
| `email` | info@edgeisle.co.ke |
| `phoneDisplay` | 0105 797 575 |
| `phoneE164` / `whatsappE164` | +254105797575 |
| `officeHours` | ⛔ not in brief, ask |
| `socials` | handle `@edgeisle`; per-platform URLs ⛔ ask which platforms exist |
| `stats` (array of `{value, suffix, label}`) | `15+` Years of experience · `30+` Corporate clients served · `25+` Events planned and delivered · `25+` Golf events in five years · `4,000+` Golfers reached through events we've planned · `1st` National Cancer Summit communications |
| `values` | Innovation, Passion, Trust, Team Work, Gratitude |
| `partnerFootnote` | Some production services are delivered with trusted specialist partners and coordinated by Edge Isle. |
| `whatsappMessages` | default + per-page overrides (see integrations) |
| `nav`, `footerNav` | main: Services, Work, Merchandise, About, Contact · footer adds Ways to work, Insights |
| `defaultSeo`, `heroVideo` (file, optional), `heroPoster` | |

### `homePage`
`headline` ("One team. From first idea to final photo."), `supportingLine` ("A Nairobi marketing and communications group that brings strategy, creativity and execution together."), `primaryCta` (Start a project), `secondaryCta` (View our work), `thinkCreateDeliver` (3 × `{title, body}`; **body copy ⛔ missing**, it comes from the 2025 Agency Profile), `featuredWork` (3 refs → caseStudy), `testimonials` (refs, max 3), `golfBand` (`title`, `body`, `image`, `cta`), `closingCta` ("Tell us your objectives").

### `aboutPage`
`story` (brief text below), `comparison` (many suppliers vs one Edge Isle team: rows of `{without, with}`), `leaders` (refs → teamMember), `process` (5 steps: Discover, Strategise, Create, Execute, Evaluate, each with body ⛔), `partners` (refs → partner).

Brand story (from the brief, approved): *Most organisations juggle a designer, a printer, an event planner and a photographer, and get mixed messages and uneven quality. Edge Isle replaces that with one brief and one point of contact, so design, production and delivery match across every channel.*

### `waysToWorkPage`
5 × `{title, slug, summary, bestFor}`: Single project, Branding & production, Campaign, Event & activation, Ongoing support. Note: "Scope and fees agreed per engagement." No prices.

### `legalPage` (documents: privacy, terms)

## Collections

### `service`
`title`, `slug`, `order`, `number`, `summary`, `intro` (richText), `included` (string[]), `relatedCaseStudies` (refs), `relatedProducts` (refs) or `relatedEvents`, `faqs` (faqItem[]), `showPartnerFootnote` (bool), `parent` (ref → service, for Golf under Events), `golfFramework` (7 × `{phase, title, body}`, Golf only ⛔), `tournamentFormats` (Golf only ⛔), `sponsorVisibility` (Golf only ⛔), `hero` (imageWithAlt), `seo`, `ctaPreselect`.

Seed the 7 pages with the "included" lists from the brief:

| Slug | Title | Included |
|---|---|---|
| `strategy-marketing-communications` | Strategy & Marketing Communications | Campaign development, marketing consultancy, employee communications, training (incl. B2B sales and marketing support) |
| `creative-design-brand` | Creative Design & Brand Development | Corporate identity, logos, brand guidelines, company profiles, brochures, annual reports, campaign creative |
| `advertising-pr-digital` | Advertising, PR & Digital | Media buying, print and outdoor, PR and media engagement, social media, bulk SMS, e-newsletters |
| `events` | Events & Experiential Activations | Corporate events, conferences, launches, activations, exhibitions, staff and client functions, event branding |
| `events/golf-tournaments` | Golf Tournaments & Sports Events | 7-phase framework, tournament formats, sponsor visibility, golf portfolio |
| `branding-merchandise-production` | Branding, Merchandise & Production | Apparel, accessories, gift packs, display, office and vehicle branding (links to catalogue) |
| `content-photography-video` | Content, Photography & Video | Event coverage, documentaries, social content |

"Six capabilities" = the 6 top-level services. Golf is a sub-page of Events, not a seventh capability.

### `caseStudy`
`title`, `slug`, `client` (ref → client, or `clientName` text when the logo isn't approved), `capabilities` (array of: `events` | `golf` | `pr` | `design` | `merchandise` | `content`, which drives the Work filter), `year`, `summary`, `challenge` (richText), `whatWeDid` (richText + `deliverables` string[]), `results` (`{value?, label}`[] + richText), `partnersOnProject` (refs → partner, labelled "Partners on this project"), `hero`, `gallery` (imageWithAlt[], min 4 recommended), `relatedServices` (refs), `testimonial` (ref), `featured` (bool), `seo`.

Launch case studies (brief): **Fusion Capital, National Cancer Institute, Toolkit iSkills, Maridady Motors, Namati, Peace Golf Tournament.** Facts for all six ⛔ missing. Known proof points you may use: Namati report designed, printed and launched with the National Lands Commission (partner); National Cancer Summit communications; three editions of the INUA Boy Child tour for Maridady Motors; Peace Golf Tournament. Proposed slugs: `fusion-capital`, `national-cancer-institute`, `toolkit-iskills`, `maridady-motors-inua-boy-child`, `namati-annual-report` (brief example), `peace-golf-tournament`.

### `productCategory`
4 docs: Apparel (`apparel`), Accessories (`accessories`), Gifts & packs (`gifts-packs`), Display & spaces (`display-spaces`), each with `description`, `image`, `order`.

### `collection`
Golf Day Kit, Conference Delegate Pack, Staff Onboarding Pack, Corporate Year-End Gifts. Filters across categories, not new products: `title`, `slug`, `description`, `image`.

### `product`
`name`, `slug`, `category` (ref), `collections` (refs), `photos` (`{plain: imageWithAlt, brandedMockup: imageWithAlt}`[]), `description`, `colours` (`{name, hex}`[]), `sizes` (string[]), `brandingMethods` (string[]: e.g. embroidery, screen print, DTF, laser engraving; ⛔ confirm list), `moq` (number), `leadTime` (string), `purchaseMode` (`quote` default | `buy`), `price` (KES, hidden & ignored unless `buy`), `stock` (phase 2), `seo`.

Seed products (brief): Apparel: polo shirts, golf shirts, T-shirts, hoodies, jackets. Accessories: caps, bags, umbrellas, water bottles, notebooks. Gifts & packs: executive gift sets, delegate packs, welcome packs. Display & spaces: roll-up banners, teardrop flags, signage, office branding, vehicle branding.

### `client`
`name`, `logo` (SVG/PNG, mono-friendly), `permissionToDisplay` (bool, **default false**; logo wall shows only `true`), `permissionNote` (who approved, date), `url`, `order`.
Candidates from the 2025 portfolio deck (subject to permission): COTECNA, Geotronics, Kipipiri Golf Club, The ARK Real Estate, Kinetics, Ambrosia Food Market, Ultra Unique Motors, AIC Chebisaas Boys Alumni Association.

### `partner`
`name`, `logo`, `url`. Rendered **only** as "Partners on our projects". Seed: NCIC, National Lands Commission, Infinix, University of Nairobi, Ashden Awards.

### `testimonial`
`quote`, `name`, `title`, `organisation`, `photo?`, `permissionToDisplay` (bool, default false), `caseStudy` (ref?). ⛔ None supplied yet; the 2020 one is retired.

### `teamMember`
`name`, `role`, `photo`, `bio` (≈80 words ⛔), `linkedin?`, `order`. Seed: Mark Macharia, Founder and CEO. Interim photo in `public/images/team/mark-macharia-interim.jpg` (low-res, from the 2020 profile; replace with a new high-res photo).

### `post` (Insights)
`title`, `slug`, `excerpt`, `cover`, `body` (richText), `category` (Event recap | Campaign story | Marketing tips), `author` (ref → teamMember), `publishedAt`, `seo`. The Insights nav appears only when `count(*[_type=="post" && defined(publishedAt)]) >= 4`.

## Empty-state behaviour

| Content | Empty in production | Empty in development |
|---|---|---|
| Featured work / Work grid | Section hidden; `/work` shows "Case studies coming soon" with a Start a project CTA | MediaSlot cards |
| Logo wall | Hidden | Notice: "No approved client logos yet" |
| Testimonials | Hidden | Notice |
| Product photos | Product hidden from listings | MediaSlot |
| Hero video | Poster image | Poster or MediaSlot |
| Golf framework / process bodies | Show titles only | Titles + "[DRAFT]" note |
