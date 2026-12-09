import type { Metadata } from "next";
import Link from "next/link";
import { ContentNeeded, MediaSlot } from "@/components/media-slot";
import { ButtonLink, Section } from "@/components/section";
import { GolfBand } from "@/components/home/golf-band";
import {
  BRAND,
  CONTACT,
  HOME_COPY,
  MERCH_CATEGORIES,
  SERVICES,
  STATS,
  whatsappUrl,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: { absolute: `${BRAND.name} | ${BRAND.tagline}` },
  description: HOME_COPY.supportingLine,
};

const THINK_CREATE_DELIVER = ["Think", "Create", "Deliver"] as const;

// Brief names Namati, National Cancer Institute and Maridady Motors as the featured three.
const FEATURED_WORK = [
  { slug: "namati-annual-report", title: "Namati" },
  { slug: "national-cancer-institute", title: "National Cancer Institute" },
  { slug: "maridady-motors-inua-boy-child", title: "Maridady Motors" },
] as const;

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <Section id="hero" level={1} title={HOME_COPY.headline} tone="white">
        <p className="mb-8 max-w-prose text-lg">{HOME_COPY.supportingLine}</p>
        <p className="eyebrow mb-8 text-grey-700">{BRAND.tagline}</p>
        <div className="mb-10 flex flex-wrap gap-4">
          <ButtonLink href="/start-a-project">{HOME_COPY.primaryCta}</ButtonLink>
          <ButtonLink href="/work" variant="secondary">
            {HOME_COPY.secondaryCta}
          </ButtonLink>
        </div>
        <MediaSlot
          aspect="aspect-[4/5] md:aspect-video"
          label="Hero: muted event or golf video loop on desktop, still poster on mobile (16:9, 4:5 mobile crop), supplied by Edge Isle"
        />
      </Section>

      {/* 2. Proof strip */}
      <Section id="proof" title="Proof" srOnlyTitle tone="black">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-3">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1">{stat.label}</dt>
              <dd className="font-display text-5xl font-bold text-brand sm:text-6xl">
                {stat.value}
                {stat.suffix}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* 3. Think, Create, Deliver */}
      <Section id="think-create-deliver" title="Think, Create, Deliver">
        <ul className="grid gap-8 md:grid-cols-3">
          {THINK_CREATE_DELIVER.map((word) => (
            <li key={word}>
              <h3 className="mb-3">{word}</h3>
              <ContentNeeded>
                {word} column body copy from the 2025 Agency Profile (not yet supplied)
              </ContentNeeded>
            </li>
          ))}
        </ul>
      </Section>

      {/* 4. What we do */}
      <Section id="what-we-do" title="What we do" tone="grey">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <li key={service.slug} className="bg-paper">
              <Link
                href={`/services/${service.slug}`}
                className="block h-full border-t-4 border-brand p-6 hover:bg-grey-100"
              >
                <span className="font-display text-xl font-semibold text-grey-700">
                  {service.number}
                </span>
                <h3 className="mt-2">{service.title}</h3>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* 5. Featured work */}
      <Section id="featured-work" title="Featured work">
        <ul className="mb-8 grid gap-6 md:grid-cols-3">
          {FEATURED_WORK.map((work) => (
            <li key={work.slug}>
              <Link href={`/work/${work.slug}`} className="block">
                <MediaSlot label={`${work.title} case study photo, 4:3, supplied by Edge Isle`} />
                <h3 className="mt-3">{work.title}</h3>
              </Link>
            </li>
          ))}
        </ul>
        <ButtonLink href="/work" variant="secondary">
          {HOME_COPY.secondaryCta}
        </ButtonLink>
      </Section>

      {/* 6. Client logo wall */}
      <Section id="clients" title="Clients" tone="grey">
        <ContentNeeded>
          Approved client logos. Only clients who have given written permission are shown, so no
          names are listed until that is confirmed
        </ContentNeeded>
      </Section>

      {/* 7. Merchandise teaser */}
      <Section id="merchandise" title="Merchandise">
        <ul className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {MERCH_CATEGORIES.map((category) => (
            <li key={category.slug}>
              <Link href={`/merchandise/${category.slug}`} className="block">
                <MediaSlot
                  aspect="aspect-square"
                  label={`${category.title} product photo, 1:1, supplied by Edge Isle`}
                />
                <h3 className="mt-3">{category.title}</h3>
              </Link>
            </li>
          ))}
        </ul>
        <ButtonLink href="/merchandise/quote">Request a Quote</ButtonLink>
      </Section>

      {/* 8. Golf and events band (the only place the parallax is mounted) */}
      <GolfBand />

      {/* 9. Testimonials */}
      <Section id="testimonials" title="Testimonials">
        <ContentNeeded>
          Two or three current testimonials with name, title, organisation and written permission
          (none supplied; the 2020 testimonial is retired)
        </ContentNeeded>
      </Section>

      {/* 10. Closing CTA */}
      <Section id="closing-cta" title={HOME_COPY.closingCta} tone="black">
        <div className="flex flex-wrap gap-4">
          <ButtonLink href="/start-a-project">{HOME_COPY.primaryCta}</ButtonLink>
          <ButtonLink href={whatsappUrl()} variant="onDark">
            WhatsApp {CONTACT.phoneDisplay}
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
