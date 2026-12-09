import type { Metadata } from "next";
import Link from "next/link";
import { ContentNeeded, MediaSlot } from "@/components/media-slot";
import { ButtonLink, Section } from "@/components/section";
import { BRAND, CONTACT, whatsappUrl } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact Edge Isle at ${CONTACT.address}. Phone and WhatsApp ${CONTACT.phoneDisplay}, email ${CONTACT.email}.`,
};

export default function ContactPage() {
  return (
    <>
      <Section id="details" level={1} title="Contact">
        <address className="mb-8 space-y-2 text-lg not-italic">
          <p>{BRAND.legalName}</p>
          <p>{CONTACT.address}</p>
          <p>
            Phone and WhatsApp:{" "}
            <a href={`tel:${CONTACT.phoneE164}`} className="font-semibold underline">
              {CONTACT.phoneDisplay}
            </a>{" "}
            ({CONTACT.phoneIntlDisplay})
          </p>
          <p>
            Email:{" "}
            <a href={`mailto:${CONTACT.email}`} className="font-semibold underline">
              {CONTACT.email}
            </a>
          </p>
          <p>Social: {BRAND.handle}</p>
        </address>
        <div className="flex flex-wrap gap-4">
          <ButtonLink href={whatsappUrl()}>Chat on WhatsApp</ButtonLink>
          <ButtonLink href="/start-a-project" variant="secondary">
            Start a project
          </ButtonLink>
        </div>
      </Section>

      <Section id="enquiry" title="Send us a brief" tone="grey">
        <p>
          Our multi-step project brief lives on{" "}
          <Link href="/start-a-project" className="font-semibold underline">
            Start a project
          </Link>
          .
        </p>
      </Section>

      <Section id="map" title="Find us">
        <MediaSlot
          aspect="aspect-video"
          label="Embedded Google Map of Milestone Building, Ridgeways (needs the map pin from Edge Isle)"
        />
      </Section>

      <Section id="hours" title="Office hours" tone="white">
        <ContentNeeded>Office hours (not in the brief, ask Edge Isle)</ContentNeeded>
      </Section>
    </>
  );
}
