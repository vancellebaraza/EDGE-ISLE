import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { MediaSlot } from "@/components/media-slot";
import { Section } from "@/components/section";
import { ButtonLink } from "@/components/ui/button";
import { GolfBand } from "@/components/home/golf-band";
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
      {/* 1. Hero: headline, supporting line, two buttons, event/golf media */}
      <Section
        id="hero"
        level={1}
        tone="black"
        eyebrow={BRAND.tagline}
        title={HOME_COPY.headline}
        headingClassName="mb-6 max-w-5xl"
        className="[&>div]:pt-12 md:[&>div]:pt-20"
      >
        <p className="mb-8 max-w-prose text-lg text-white/85 md:text-xl">
          {HOME_COPY.supportingLine}
        </p>
        <div className="mb-12 flex flex-wrap gap-4">
          <ButtonLink href="/start-a-project" size="lg" arrow>
            {HOME_COPY.primaryCta}
          </ButtonLink>
          <ButtonLink href="/work" size="lg" variant="onDark">
            {HOME_COPY.secondaryCta}
          </ButtonLink>
        </div>
        <MediaSlot
          aspect="aspect-[4/3] md:aspect-video"
          label="Hero: muted event or golf video loop on desktop, still poster on mobile (16:9), supplied by Edge Isle"
        />
      </Section>

      {/* 2. Six services */}
      <Section id="what-we-do" title="What we do" eyebrow="Six capabilities, one contact">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <li
              key={service.slug}
              className="reveal"
              style={{ "--i": i % 3 } as React.CSSProperties}
            >
              <Link
                href={`/services/${service.slug}`}
                className="group flex h-full flex-col border-x border-t-4 border-b border-grey-25 bg-paper p-6 transition-[transform,border-color] duration-200 ease-(--ease-out) hover:-translate-y-0.5 hover:border-brand"
              >
                <span className="font-display text-xl font-semibold text-grey-700">
                  {service.number}
                </span>
                <h3 className="mt-2 mb-3">{service.title}</h3>
                <p className="mb-6 text-sm leading-relaxed text-grey-700">
                  {service.included.join(" · ")}
                </p>
                <span className="mt-auto inline-flex items-center gap-1 font-semibold">
                  Learn more
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-5 transition-transform duration-150 ease-(--ease-out) group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* 3. Golf and events band: the only place the parallax is mounted */}
      <GolfBand />

      {/* 4. Work preview */}
      <Section id="featured-work" title="Our work" eyebrow="Featured" tone="grey">
        <ul className="mb-10 grid gap-6 md:grid-cols-3">
          {FEATURED_WORK.map((work, i) => (
            <li key={work.slug} className="reveal" style={{ "--i": i } as React.CSSProperties}>
              <Link href={`/work/${work.slug}`} className="group block">
                <div className="overflow-hidden">
                  <MediaSlot
                    label={`${work.title} case study photo, 4:3, supplied by Edge Isle`}
                    className="transition-transform duration-300 ease-(--ease-out) group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="mt-4 mb-2">{work.title}</h3>
                <p className="mb-3 text-grey-700">{work.line}</p>
                <span className="inline-flex items-center gap-1 font-semibold">
                  View case study
                  <ArrowRight
                    aria-hidden="true"
                    className="size-5 transition-transform duration-150 ease-(--ease-out) group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <ButtonLink href="/work" variant="secondary" arrow>
          {HOME_COPY.secondaryCta}
        </ButtonLink>
      </Section>

      {/* 5. Partner footnote */}
      <Section id="partners-note" title="Specialist partners" srOnlyTitle compact>
        <p className="max-w-prose text-sm text-grey-700">{PARTNER_FOOTNOTE}</p>
      </Section>

      {/* 6. Contact call to action */}
      <Section
        id="contact-cta"
        title={HOME_COPY.closingCta}
        tone="brand"
        headingClassName="mb-6 max-w-4xl"
      >
        <div className="mb-10 flex flex-wrap gap-4">
          <ButtonLink href="/start-a-project" variant="secondary" size="lg" arrow>
            {HOME_COPY.primaryCta}
          </ButtonLink>
          <ButtonLink href={whatsappUrl()} variant="outline" size="lg">
            WhatsApp {CONTACT.phoneDisplay}
          </ButtonLink>
        </div>
        <address className="space-y-1 text-lg not-italic">
          <p>{CONTACT.address}</p>
          <p>
            <a
              href={`mailto:${CONTACT.email}`}
              className="font-semibold underline underline-offset-4"
            >
              {CONTACT.email}
            </a>
          </p>
          <p>
            <a
              href={`tel:${CONTACT.phoneE164}`}
              className="font-semibold underline underline-offset-4"
            >
              {CONTACT.phoneDisplay}
            </a>
          </p>
        </address>
      </Section>
    </>
  );
}
