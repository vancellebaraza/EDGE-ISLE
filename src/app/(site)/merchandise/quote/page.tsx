import type { Metadata } from "next";
import Link from "next/link";
import { ContentNeeded } from "@/components/media-slot";
import { Section } from "@/components/section";

export const metadata: Metadata = {
  title: "Quote basket",
  description:
    "Review the items in your quote basket and send your details to request a priced quote from Edge Isle.",
};

const QUOTE_FIELDS = [
  "Name",
  "Organisation",
  "Email",
  "Phone",
  "Delivery date",
  "Logo upload",
  "Notes",
  "Budget range",
] as const;

export default function QuotePage() {
  return (
    <>
      <Section id="basket" level={1} title="Quote basket">
        {/* Zustand basket with persisted items arrives in M9. */}
        <p className="mb-4">Your basket is empty.</p>
        <Link href="/merchandise" className="font-semibold underline">
          Browse the catalogue
        </Link>
      </Section>

      <Section id="quote-form" title="Your details" tone="grey">
        <ul className="mb-6 grid gap-x-8 sm:grid-cols-2">
          {QUOTE_FIELDS.map((field) => (
            <li key={field} className="border-b border-(--glass-border) py-2">
              {field}
            </li>
          ))}
        </ul>
        <ContentNeeded>
          Budget range bands and the consent wording to confirm with Edge Isle (see
          docs/content-gaps.md)
        </ContentNeeded>
      </Section>
    </>
  );
}
