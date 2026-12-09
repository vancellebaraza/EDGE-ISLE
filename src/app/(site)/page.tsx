import type { Metadata } from "next";
import { MediaCard } from "@/components/media-card";
import { Section } from "@/components/section";
import { ButtonLink } from "@/components/ui/button";
import { GolfBand } from "@/components/home/golf-band";
import { Hero } from "@/components/home/hero";
import { StackedSections } from "@/components/home/stacked-sections";
import {
  BRAND,
  CONTACT,
  HOME_COPY,
  PARTNER_FOOTNOTE,
  SERVICES,
  whatsappUrl,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: { absolute: `${BRAND.name} | ${BRAND.tagline}` },
  description: HOME_COPY.supportingLine,
};

// The brief names Namati, National Cancer Institute and Maridady Motors as the featured three.
// The one-liners are proof points from the brief, nothing more.
const FEATURED_WORK = [
  {
    slug: "namati-annual-report",
    title: "Namati",
    line: "Report designed, printed and launched with the National Lands Commission",
  },
  {
    slug: "national-cancer-institute",
    title: "National Cancer Institute",
    line: "National Cancer Summit communications",
  },
  {
    slug: "maridady-motors-inua-boy-child",
    title: "Maridady Motors",
    line: "Three editions of the INUA Boy Child tour",
  },
] as const;

export default function HomePage() {
  return (
    <>
      {/* 1. Hero: full-screen parallax block with its own services strip */}
      <Hero />

      {/* 2 and 3. What we do stays pinned while the Golf band slides up and covers it */}
      <StackedSections
        under={
                <Section id="what-we-do" title="What we do" eyebrow="Six capabilities, one contact">
                  <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {SERVICES.map((service, i) => (
                      <li
                        key={service.slug}
                        className="reveal"
                        style={{ "--i": i % 3 } as React.CSSProperties}
                      >
                        <MediaCard
                          href={`/services/${service.slug}`}
                          label={service.number}
                          title={service.title}
                          description={service.included.join(" · ")}
                          cta="Learn more"
                        />
                      </li>
                    ))}
                  </ul>
                </Section>
        }
        over={<GolfBand />}
      />

      {/* 4. Work preview */}
      <Section id="featured-work" title="Our work" eyebrow="Featured" tone="white">
        <ul className="mb-8 grid gap-5 md:grid-cols-3">
          {FEATURED_WORK.map((work, i) => (
            <li key={work.slug} className="reveal" style={{ "--i": i } as React.CSSProperties}>
              {/* Photo needed: <client> case study photo, 4:3 (docs/content-gaps.md #21). Pass `image` when supplied. */}
              <MediaCard
                href={`/work/${work.slug}`}
                label="Case study"
                title={work.title}
                description={work.line}
                cta="View case study"
              />
            </li>
          ))}
        </ul>
        <ButtonLink href="/work" variant="secondary" arrow>
          {HOME_COPY.secondaryCta}
        </ButtonLink>
      </Section>

      {/* 5. Partner footnote */}
      <Section id="partners-note" title="Specialist partners" srOnlyTitle compact tone="white">
        <p className="text-muted-ui max-w-prose text-sm">{PARTNER_FOOTNOTE}</p>
      </Section>

      {/* 6. Contact call to action */}
      <Section
        id="contact-cta"
        title={HOME_COPY.closingCta}
        tone="black"
        headingClassName="mb-6 max-w-4xl"
      >
        <div className="mb-8 flex flex-wrap gap-3">
          <ButtonLink href="/start-a-project" size="lg" arrow>
            {HOME_COPY.primaryCta}
          </ButtonLink>
          <ButtonLink href={whatsappUrl()} variant="onDark" size="lg">
            WhatsApp {CONTACT.phoneDisplay}
          </ButtonLink>
        </div>
        <address className="text-muted-ui space-y-1 text-lg not-italic">
          <p>{CONTACT.address}</p>
          <p>
            <a
              href={`mailto:${CONTACT.email}`}
              className="font-medium text-white underline underline-offset-4"
            >
              {CONTACT.email}
            </a>
          </p>
          <p>
            <a
              href={`tel:${CONTACT.phoneE164}`}
              className="font-medium text-white underline underline-offset-4"
            >
              {CONTACT.phoneDisplay}
            </a>
          </p>
        </address>
      </Section>
    </>
  );
}
