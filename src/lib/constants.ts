/**
 * Typed FALLBACK for values the brief fixes. From M1 these live in Sanity `siteSettings`
 * and components read them from there; this file only backs them up. Source: docs/brief.md.
 * Do not add facts that are not in the brief.
 */

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const BRAND = {
  name: "Edge Isle",
  legalName: "Edge Isle Group Ltd",
  tagline: "Your Image, Our Business",
  handle: "@edgeisle",
} as const;

export const CONTACT = {
  address: "Milestone Building, Ridgeways, Nairobi",
  email: "info@edgeisle.co.ke",
  phoneDisplay: "0105 797 575",
  phoneIntlDisplay: "+254 105 797 575",
  phoneE164: "+254105797575",
  whatsappE164: "+254105797575",
  whatsappNumber: "254105797575",
} as const;

export const HOME_COPY = {
  headline: "One team. From first idea to final photo.",
  supportingLine:
    "A Nairobi marketing and communications group that brings strategy, creativity and execution together.",
  primaryCta: "Start a project",
  secondaryCta: "View our work",
  closingCta: "Tell us your objectives",
} as const;

export const STATS = [
  { value: "15", suffix: "+", label: "Years of experience" },
  { value: "30", suffix: "+", label: "Corporate clients served" },
  { value: "25", suffix: "+", label: "Events planned and delivered" },
  { value: "25", suffix: "+", label: "Golf events in five years" },
  { value: "4,000", suffix: "+", label: "Golfers reached through events we've planned" },
  { value: "1st", suffix: "", label: "National Cancer Summit communications" },
] as const;

export const VALUES = ["Innovation", "Passion", "Trust", "Team Work", "Gratitude"] as const;

export const PROCESS_STEPS = ["Discover", "Strategise", "Create", "Execute", "Evaluate"] as const;

export const PARTNER_FOOTNOTE =
  "Some production services are delivered with trusted specialist partners and coordinated by Edge Isle.";

export const BRAND_STORY =
  "Most organisations juggle a designer, a printer, an event planner and a photographer, and get mixed messages and uneven quality. Edge Isle replaces that with one brief and one point of contact, so design, production and delivery match across every channel.";

/** Partners are NOT clients. Rendered only under "Partners on our projects". */
export const PARTNERS = [
  "NCIC",
  "National Lands Commission",
  "Infinix",
  "University of Nairobi",
  "Ashden Awards",
] as const;

export const MAIN_NAV = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Merchandise", href: "/merchandise" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export type ServiceSlug =
  | "strategy-marketing-communications"
  | "creative-design-brand"
  | "advertising-pr-digital"
  | "events"
  | "branding-merchandise-production"
  | "content-photography-video";

export interface Service {
  /** Path under /services, e.g. "events/golf-tournaments" */
  slug: string;
  number: string;
  title: string;
  included: readonly string[];
  /** Whether the specialist-partners footnote applies. Brief: "relevant pages" (not specified, confirm). */
  parent?: string;
}

/** The six capabilities. Golf is a sub-page of Events, not a seventh capability. */
export const SERVICES: readonly Service[] = [
  {
    slug: "strategy-marketing-communications",
    number: "01",
    title: "Strategy & Marketing Communications",
    included: [
      "Campaign development",
      "Marketing consultancy",
      "Employee communications",
      "Training (incl. B2B sales and marketing support)",
    ],
  },
  {
    slug: "creative-design-brand",
    number: "02",
    title: "Creative Design & Brand Development",
    included: [
      "Corporate identity",
      "Logos",
      "Brand guidelines",
      "Company profiles",
      "Brochures",
      "Annual reports",
      "Campaign creative",
    ],
  },
  {
    slug: "advertising-pr-digital",
    number: "03",
    title: "Advertising, PR & Digital",
    included: [
      "Media buying",
      "Print and outdoor",
      "PR and media engagement",
      "Social media",
      "Bulk SMS",
      "E-newsletters",
    ],
  },
  {
    slug: "events",
    number: "04",
    title: "Events & Experiential Activations",
    included: [
      "Corporate events",
      "Conferences",
      "Launches",
      "Activations",
      "Exhibitions",
      "Staff and client functions",
      "Event branding",
    ],
  },
  {
    slug: "branding-merchandise-production",
    number: "05",
    title: "Branding, Merchandise & Production",
    included: [
      "Apparel",
      "Accessories",
      "Gift packs",
      "Display",
      "Office and vehicle branding",
      "Links to the catalogue",
    ],
  },
  {
    slug: "content-photography-video",
    number: "06",
    title: "Content, Photography & Video",
    included: ["Event coverage", "Documentaries", "Social content"],
  },
] as const;

export const GOLF_SERVICE: Service = {
  slug: "events/golf-tournaments",
  number: "04.1",
  title: "Golf Tournaments & Sports Events",
  included: ["7-phase framework", "Tournament formats", "Sponsor visibility", "Golf portfolio"],
  parent: "events",
};

export const MERCH_CATEGORIES = [
  {
    slug: "apparel",
    title: "Apparel",
    products: ["Polo shirts", "Golf shirts", "T-shirts", "Hoodies", "Jackets"],
  },
  {
    slug: "accessories",
    title: "Accessories",
    products: ["Caps", "Bags", "Umbrellas", "Water bottles", "Notebooks"],
  },
  {
    slug: "gifts-packs",
    title: "Gifts & packs",
    products: ["Executive gift sets", "Delegate packs", "Welcome packs"],
  },
  {
    slug: "display-spaces",
    title: "Display & spaces",
    products: [
      "Roll-up banners",
      "Teardrop flags",
      "Signage",
      "Office branding",
      "Vehicle branding",
    ],
  },
] as const;

export type MerchCategorySlug = (typeof MERCH_CATEGORIES)[number]["slug"];

export const MERCH_COLLECTIONS = [
  "Golf Day Kit",
  "Conference Delegate Pack",
  "Staff Onboarding Pack",
  "Corporate Year-End Gifts",
] as const;

export const WAYS_TO_WORK = [
  { slug: "single-project", title: "Single project" },
  { slug: "branding-production", title: "Branding & production" },
  { slug: "campaign", title: "Campaign" },
  { slug: "event-activation", title: "Event & activation" },
  { slug: "ongoing-support", title: "Ongoing support" },
] as const;

export const WAYS_TO_WORK_NOTE = "Scope and fees agreed per engagement.";

/** Launch case studies (brief). Slugs are PROPOSED in docs/content-model.md; facts for all six are still owed. */
export const LAUNCH_CASE_STUDIES = [
  { slug: "fusion-capital", title: "Fusion Capital" },
  { slug: "national-cancer-institute", title: "National Cancer Institute" },
  { slug: "toolkit-iskills", title: "Toolkit iSkills" },
  { slug: "maridady-motors-inua-boy-child", title: "Maridady Motors" },
  { slug: "namati-annual-report", title: "Namati" },
  { slug: "peace-golf-tournament", title: "Peace Golf Tournament" },
] as const;

export const WORK_FILTERS = [
  { value: "events", label: "Events" },
  { value: "golf", label: "Golf" },
  { value: "pr", label: "PR" },
  { value: "design", label: "Design" },
  { value: "merchandise", label: "Merchandise" },
  { value: "content", label: "Content" },
] as const;

/** Insights launches only with 4+ posts. No Sanity in M0, so the count is hard-wired to 0. */
export const INSIGHTS_MIN_POSTS = 4;
export const PUBLISHED_POST_COUNT = 0;
export const INSIGHTS_LIVE = PUBLISHED_POST_COUNT >= INSIGHTS_MIN_POSTS;

export function whatsappUrl(message = "Hi Edge Isle, I'd like to talk about a project."): string {
  // NEXT_PUBLIC_WHATSAPP_NUMBER (digits, country code first) overrides the brief's number if set.
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") || CONTACT.whatsappNumber;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
