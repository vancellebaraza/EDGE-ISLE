import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink, Section } from "@/components/section";
import { SERVICES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Six capabilities, one team: strategy, creative, advertising, PR and digital, events, branding and merchandise, and content, photography and video.",
};

export default function ServicesHubPage() {
  return (
    <>
      <Section id="services" level={1} title="Services">
        <p className="mb-6 max-w-prose text-lg">
          Strategy, creative, media, events, merchandise and content under one point of contact.
        </p>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <li key={service.slug}>
              <Link
                href={`/services/${service.slug}`}
                className="glass block h-full p-6"
              >
                <span className="text-muted-ui text-sm font-medium">
                  {service.number}
                </span>
                <h2 className="mt-2 !text-3xl">{service.title}</h2>
              </Link>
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
