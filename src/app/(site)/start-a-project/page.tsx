import type { Metadata } from "next";
import { ContentNeeded } from "@/components/media-slot";
import { Section } from "@/components/section";
import { WAYS_TO_WORK } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Start a project",
  description:
    "Tell Edge Isle what you need: strategy, creative, advertising, events, golf, merchandise or content. A four-step brief that arrives as a usable project brief.",
};

const NEEDS = [
  "Strategy",
  "Creative & Brand",
  "Advertising/PR/Digital",
  "Event or Activation",
  "Golf Tournament",
  "Merchandise",
  "Content/Photo/Video",
] as const;

const DETAILS = [
  "Objective",
  "Target date",
  "Approximate budget range (KES bands)",
  "Audience size or quantity",
] as const;

const CONTACT_FIELDS = [
  "Name",
  "Organisation",
  "Role",
  "Email",
  "Phone/WhatsApp",
  "How you heard about us",
] as const;

function List({ items }: { items: readonly string[] }) {
  return (
    <ul className="grid gap-x-8 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="border-b border-(--glass-border) py-2">
          {item}
        </li>
      ))}
    </ul>
  );
}

// Static shell of the four-step brief. The interactive multi-step form is built in M10.
export default function StartAProjectPage() {
  return (
    <>
      <Section id="step-1" level={1} title="Start a project" eyebrow="Step 1 of 4">
        <h2 className="mb-4 !text-3xl normal-case">What do you need?</h2>
        <List items={NEEDS} />
      </Section>
      <Section id="step-2" title="How would you like to work?" eyebrow="Step 2 of 4" tone="grey">
        <List items={WAYS_TO_WORK.map((w) => w.title)} />
      </Section>
      <Section id="step-3" title="Details" eyebrow="Step 3 of 4">
        <List items={DETAILS} />
      </Section>
      <Section id="step-4" title="Contact" eyebrow="Step 4 of 4" tone="grey">
        <List items={CONTACT_FIELDS} />
        <ContentNeeded className="mt-6">
          KES budget bands and the &ldquo;how you heard about us&rdquo; options to confirm with Edge
          Isle
        </ContentNeeded>
      </Section>
    </>
  );
}
