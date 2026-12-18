import type { MediaCardImage } from "@/components/media-card";

/**
 * Old-site stock photos (docs/content-gaps.md #23). Temporary: replace with Edge Isle's own
 * photos and confirm the licence with the client first. Keyed by service slug.
 */
export const SERVICE_IMAGES: Partial<Record<string, MediaCardImage>> = {
  "strategy-marketing-communications": {
    src: "/images/old-site/s021.jpg",
    alt: "A hand-drawn planning diagram on paper, surrounded by a laptop, phone, clock and newspaper on a wooden desk",
  },
  "creative-design-brand": {
    src: "/images/old-site/4-scaled.jpg",
    alt: "A laptop on a desk showing a brand layout grid, next to a coffee cup, headphones and a phone",
  },
  "advertising-pr-digital": {
    src: "/images/old-site/s026.jpg",
    alt: "Two people talking across a wooden table with papers and a pen",
  },
};

/** Plain team-at-a-table photo for the About page. */
export const TEAM_TABLE_IMAGE = {
  src: "/images/old-site/9-scaled.jpg",
  alt: "Colleagues meeting around a conference table with laptops and notebooks",
} as const;
