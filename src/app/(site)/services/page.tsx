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
        <p className="mb-10 max-w-prose text-lg">
          Strategy, creative, media, events, merchandise and content under one point of contact.
        </p>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <li key={service.slug} className="bg-grey-100">
              <Link
                href={`/services/${service.slug}`}
                className="block h-full border-t-4 border-brand p-6 hover:bg-grey-25"
              >
                <span className="font-display text-xl font-semibold text-grey-700">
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
