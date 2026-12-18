import type { Metadata } from "next";
import { AtmosphereBackdrop, ATMOSPHERE } from "@/components/atmosphere-image";
import { MediaCard } from "@/components/media-card";
import { ButtonLink, Section } from "@/components/section";
import { SERVICES } from "@/lib/constants";
import { SERVICE_IMAGES } from "@/lib/service-images";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Six capabilities, one team: strategy, creative, advertising, PR and digital, events, branding and merchandise, and content, photography and video.",
};

export default function ServicesHubPage() {
  return (
    <>
      <Section
        id="services"
        level={1}
        title="Services"
        tone="black"
        background={<AtmosphereBackdrop image={ATMOSPHERE.studioDesk} />}
      >
        <p className="max-w-prose text-lg">
          Strategy, creative, media, events, merchandise and content under one point of contact.
        </p>
      </Section>
      <Section id="services-list" title="All services" srOnlyTitle>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <li key={service.slug}>
              <MediaCard
                as="h2"
                href={`/services/${service.slug}`}
                label={service.number}
                title={service.title}
                image={SERVICE_IMAGES[service.slug]}
                className="min-h-40"
              />
            </li>
          ))}
        </ul>
      </Section>
      <Section id="enquire" title="Start a project" tone="black">
        <ButtonLink href="/start-a-project">Start a project</ButtonLink>
      </Section>
    </>
  );
}
