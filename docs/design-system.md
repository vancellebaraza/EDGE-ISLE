# Design system

Direction from the brief: **premium, confident, photo-led.** Real Edge Isle events and products do the selling. **Premium dark.** Main bands use a near-black to charcoal gradient (`.tone-dark`) and alternate with off-white bands (`.tone-light`). Orange is only for buttons and small accents (dots, thin rules), always with a black label on orange, and never a section background. Cards and the header are frosted glass. Motion stays subtle.

## Colour tokens (Tailwind v4 `@theme` in `globals.css`)

```css
@theme {
  --color-brand: #F15A22;        /* Edge Isle orange: buttons, highlights, shapes, large headings */
  --color-brand-hover: #D94A15;  /* hover/pressed (black label still 4.9:1) */
  --color-ink: #000000;          /* text, dark bands */
  --color-ink-soft: #231F20;     /* the logo's rich black: dark cards on black bands */
  --color-grey: #86878A;         /* support: captions on dark, dividers */
  --color-grey-700: #4A4B4E;     /* secondary text on white (passes AA) */
  --color-grey-100: #F2F2F2;
  --color-grey-25: #C8C7C7;      /* approved 25% grey logo background */
  --color-grey-40: #A7A5A6;      /* approved 40% grey logo background */
  --color-paper: #F6F5F2;      /* off-white band */

  --font-display: var(--font-instrument-serif), Georgia, serif;
  --font-sans: var(--font-inter), system-ui, sans-serif;
}
```

Retire the old site's gold `#fdc134`. Don't use the navy, yellow or gradient shapes from the 2020 profile PDF. They're off-brand.

### Contrast rules (WCAG 2.1 AA)

| Pairing | Use for | OK? |
|---|---|---|
| Black on white / white on black | All text | ✅ |
| Orange `#F15A22` on white | Text 24px+ (or 18.5px+ bold) only, icons, shapes | ⚠️ large only (3.4:1) |
| Black text on orange | Primary button label, badges | ✅ (6.2:1) |
| White text on orange | Button label only at 18px+ bold | ⚠️ large only |
| Orange on black | Headings, highlights, links on dark bands | ✅ (6.2:1) |
| `--color-grey` `#86878A` on white | Never for body text (3.6:1) | ❌ use `grey-700` (8.7:1) |
| `--color-grey` `#86878A` on black | Captions on dark bands | ✅ (5.9:1) |

Primary button = orange background with **black** label. That's the safest choice and it matches the logo.

## Typography

- **Headings:** Instrument Serif (one weight, 400), large, tight (line-height 1, tracking -0.025em), sentence case. No all-caps headlines, no faux bold.
- **Body, nav, buttons, labels:** Inter 400/500, 16px minimum on mobile, 1.6 line height, 65ch max line length. Eyebrows are small Inter 500 with an orange dot.
- Fluid sizes with `clamp()`: H1 `clamp(3rem, 8.5vw, 6.25rem)`, H2 `clamp(2.25rem, 5vw, 3.75rem)`, H3 `1.5rem–2rem`.

## Layout

- Container: max `80rem` (1280px), side padding `1.25rem` mobile / `2rem` tablet / `3rem` desktop.
- Section vertical rhythm: `py-12` mobile, `py-16` desktop (`compact`: `py-6`/`py-8`). Bands alternate **dark → off-white → dark**; never two of the same tone back to back.
- **Glass:** the sticky header and every card use `.glass` (translucent fill, `backdrop-blur`, 1px hairline border, 16px radius). The tone sets the fill and border, so text stays readable on both dark and light bands. Muted copy is `text-muted-ui`.
- **Swoosh divider:** a component traced from the orange swoosh under the logo (the shape is in `public/brand/edge-isle-logo.svg`, the last orange path). Optional divider; the tone change already separates bands.
- Grid: 4 columns mobile, 8 tablet, 12 desktop. Cards stack to 1 column at 360px.

## Logo usage

| File | Where |
|---|---|
| `edge-isle-logo.svg` | Default: header on white, documents |
| `edge-isle-logo-reversed.svg` | Black bands, dark footer, dark hero overlays |
| `edge-isle-mark.svg` / `-reversed` | Favicon, small spaces, social avatar, loading states |
| 25% / 40% grey backgrounds | Approved backgrounds for the full-colour logo (see brief) |

Minimum width: 120px for the full logo, 32px for the mark. Clear space = height of the "E" in the wordmark on all sides. Don't recolour, stretch or add effects. The footer "stacked badge" = logo + tagline in tracked uppercase underneath (built in code, not an image).

## Components (look and behaviour)

- **Buttons:** pill-shaped, Inter 500. Primary (orange bg, black label, 48px min height), secondary (black bg, white label, for light bands), onDark (frosted glass, white label, for dark bands), link with an arrow that nudges 4px on hover. Press state scales to 0.98. Focus ring 2px orange + 2px offset.
- **Service card:** number (01–06), serif title, one-line summary, arrow. Glass card; on hover the fill brightens and the card lifts 2px.
- **Case study card:** photo (4:3) with client eyebrow, title, capability tags. Image zooms 1.03 on hover (transform only).
- **Product card:** square photo (plain first, branded mock-up on hover/focus), name, MOQ, "Add to quote".
- **Stat:** large serif number in white on dark, label in muted Inter.
- **MediaSlot:** a dark surface with a soft gradient, a faint Edge Isle mark and a small quiet label like "Golf event photo, 16:9, supplied by Edge Isle". No dashed borders anywhere. Development builds only. In production an empty image slot hides its section.
- **WhatsApp button:** floating, fixed to the right edge on every page (mounted in `SiteShell`, `components/site/whatsapp-button.tsx`). 56px, the real WhatsApp glyph in white on WhatsApp green (`#25D366`, allowed here only), opens `wa.me` in a new tab. Never covers a sticky mobile CTA bar if one is added.
- **Forms:** labels above fields, 48px inputs, error text in black with an orange icon (not orange text), step progress as "Step 2 of 4" plus a bar.

## Motion

- Section reveal: fade + 16px rise, 400ms, `ease-out`, once, staggered 60ms in grids. Use `motion/react` `whileInView`.
- Count-up on the proof strip: 1.2s, runs once when 50% visible, formats `4,000+` correctly.
- Logo wall: CSS marquee ~40s per loop, pauses on hover/focus.
- **Hero:** one full-screen block (100svh). Layered brand-graphic parallax (gradient, large mark, orange/black shapes; each layer its own file in `home/hero-layers/`), the headline as the middle layer, a dark readability gradient under the text, optional muted looping video behind everything (`/public/video/hero.mp4` + `hero-poster.jpg`, desktop only, off under reduced motion or save-data, plays only on screen; absent file = brand layers show). Header is transparent over the hero and frosted after it. A frosted strip at the bottom lists the six services and a Start a project button.
- **Smooth scroll:** Lenis site-wide (one instance, GSAP ticker), off under reduced motion.
- **No:** sliders/carousels for hero, scroll-jacking, bouncy springs. Parallax only in the hero and the Golf band.
- Everything is off under `prefers-reduced-motion: reduce` (show final states immediately).

## Imagery

Real photography only: golf events, summits, launches, branded merchandise. One warm colour grade across all photos (ask the photographer for one LUT/preset). Aspect ratios: hero 16:9 (mobile 4:5 crop through Sanity hotspot), cards 4:3, products 1:1, gallery mixed. Always set the Sanity hotspot so mobile crops keep faces and logos.
