# Design system

Direction from the brief: **premium, confident, photo-led.** Real Edge Isle events and products do the selling. Orange is a sharp accent on black and white. Full-width bands alternate white and black. Motion stays subtle.

## Colour tokens (Tailwind v4 `@theme` in `globals.css`)

```css
@theme {
  --color-brand: #F15A22;        /* Edge Isle orange: buttons, highlights, shapes, large headings */
  --color-brand-hover: #D94A15;  /* hover/pressed (black label still 4.9:1) */
  --color-ink: #000000;          /* text, dark bands */
  --color-ink-soft: #231F20;     /* the logo's rich black: dark cards on black bands */
  --color-grey: #86878A;         /* support: captions on dark, dividers */
  --color-grey-700: #4A4B4E;     /* secondary text on white (passes AA) */
  --color-grey-100: #F2F2F2;     /* light band, MediaSlot fill */
  --color-grey-25: #C8C7C7;      /* approved 25% grey logo background */
  --color-grey-40: #A7A5A6;      /* approved 40% grey logo background */
  --color-paper: #FFFFFF;

  --font-display: var(--font-barlow-condensed), "Arial Narrow", sans-serif;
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

- **Display / headings:** Barlow Condensed 600–700, uppercase for H1/H2 and eyebrows, tight leading (1.0–1.05). It echoes the condensed EDGE ISLE wordmark.
- **Tagline / eyebrows:** Barlow Condensed or Inter 500, uppercase, `tracking-[0.3em]`, like the "Y O U R  I M A G E ,  O U R  B U S I N E S S" lock-up on the profile cover.
- **Body:** Inter 400/500, 16px minimum on mobile, 1.6 line height, 65ch max line length.
- Fluid sizes with `clamp()`: H1 `clamp(2.75rem, 9vw, 6.5rem)`, H2 `clamp(2rem, 5vw, 3.75rem)`, H3 `1.5rem–2rem`.

## Layout

- Container: max `80rem` (1280px), side padding `1.25rem` mobile / `2rem` tablet / `3rem` desktop.
- Section vertical rhythm: `py-16` mobile, `py-24` desktop. Bands alternate **white → black → white**; use `grey-100` sparingly for forms and catalogue.
- **Swoosh divider:** a component traced from the orange swoosh under the logo (the shape is in `public/brand/edge-isle-logo.svg`, the last orange path). Use it as the section divider between major bands. Use it at most once per screen height, so it stays special.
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

- **Buttons:** primary (orange bg, black label, 48px min height), secondary (black bg, white label; inverted on dark bands), ghost/link with an arrow that nudges 4px on hover. Press state scales to 0.98. Focus ring 2px orange + 2px offset.
- **Service card:** number (01–06), condensed title, one-line summary, arrow. On hover the card lifts with a thin orange top border.
- **Case study card:** photo (4:3) with client eyebrow, title, capability tags. Image zooms 1.03 on hover (transform only).
- **Product card:** square photo (plain first, branded mock-up on hover/focus), name, MOQ, "Add to quote".
- **Stat:** huge condensed number in orange on black, label in white Inter.
- **MediaSlot:** `grey-100` block, dashed `grey-40` border, centred label like "Golf event photo, 16:9, supplied by Edge Isle". Development builds only. In production an empty image slot hides its section.
- **WhatsApp button:** fixed bottom-right, 56px, WhatsApp green is allowed here only. Above the mobile sticky CTA bar, never covering it.
- **Forms:** labels above fields, 48px inputs, error text in black with an orange icon (not orange text), step progress as "Step 2 of 4" plus a bar.

## Motion

- Section reveal: fade + 16px rise, 400ms, `ease-out`, once, staggered 60ms in grids. Use `motion/react` `whileInView`.
- Count-up on the proof strip: 1.2s, runs once when 50% visible, formats `4,000+` correctly.
- Logo wall: CSS marquee ~40s per loop, pauses on hover/focus.
- Hero: muted looping video on desktop only (≤ 3 MB, 720p, poster first); static poster on mobile.
- **No:** sliders/carousels for hero, parallax on text, scroll-jacking, page-wide smooth scroll, bouncy springs.
- Everything is off under `prefers-reduced-motion: reduce` (show final states immediately).

## Imagery

Real photography only: golf events, summits, launches, branded merchandise. One warm colour grade across all photos (ask the photographer for one LUT/preset). Aspect ratios: hero 16:9 (mobile 4:5 crop through Sanity hotspot), cards 4:3, products 1:1, gallery mixed. Always set the Sanity hotspot so mobile crops keep faces and logos.
