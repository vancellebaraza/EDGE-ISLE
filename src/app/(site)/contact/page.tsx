import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { ContentNeeded, MediaSlot } from "@/components/media-slot";
import { Section } from "@/components/section";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { ButtonLink } from "@/components/ui/button";
import { BRAND, CONTACT, whatsappUrl } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact Edge Isle at ${CONTACT.address}. Phone and WhatsApp ${CONTACT.phoneDisplay}, email ${CONTACT.email}.`,
};

export default function ContactPage() {
  return (
    <>
      {/* Dark section, flowing paths behind, serif headline on top */}
      <BackgroundPaths id="details" aria-labelledby="details-heading">
        <div className="mx-auto w-full max-w-site px-5 pt-28 pb-12 sm:px-8 md:pt-32 md:pb-16 lg:px-12">
          <p className="eyebrow mb-3 text-white/70">{BRAND.legalName}</p>
          <h1 id="details-heading" className="mb-8 max-w-4xl">
            Contact
          </h1>

          {/* Action row */}
          <div className="mb-8 flex flex-wrap gap-3">
            <ButtonLink href="/start-a-project" size="lg" arrow>
              Start a project
            </ButtonLink>
            <ButtonLink href={whatsappUrl()} variant="onDark" size="lg">
              <MessageCircle aria-hidden="true" className="size-5" />
              Chat on WhatsApp
            </ButtonLink>
            <ButtonLink href={`mailto:${CONTACT.email}`} variant="onDark" size="lg">
              <Mail aria-hidden="true" className="size-5" />
              {CONTACT.email}
            </ButtonLink>
            <ButtonLink href={`tel:${CONTACT.phoneE164}`} variant="onDark" size="lg">
              <Phone aria-hidden="true" className="size-5" />
              {CONTACT.phoneDisplay}
            </ButtonLink>
          </div>

          <address className="text-muted-ui mb-12 space-y-1 text-lg not-italic">
            <p>{CONTACT.address}</p>
            <p>
              {CONTACT.phoneIntlDisplay} (phone and WhatsApp) · {BRAND.handle}
            </p>
          </address>

          {/* The existing "Send us a brief" content, in a frosted glass card */}
          <div className="glass max-w-2xl p-6 md:p-8">
            <h2 className="mb-4 text-4xl">Send us a brief</h2>
            <p className="mb-4">
              Our multi-step project brief lives on{" "}
              <Link href="/start-a-project" className="font-medium underline underline-offset-4">
                Start a project
              </Link>
              .
            </p>
            <ContentNeeded>
              An on-page contact form (Zod, Turnstile and Resend) is built with the forms work. Only
              the project brief link exists today
            </ContentNeeded>
          </div>
        </div>
      </BackgroundPaths>

      <Section id="map" title="Find us">
        <MediaSlot
          aspect="aspect-video"
          label="Embedded Google Map of Milestone Building, Ridgeways (needs the map pin from Edge Isle)"
        />
        <ContentNeeded className="mt-6">Office hours (not in the brief, ask Edge Isle)</ContentNeeded>
      </Section>
    </>
  );
}
