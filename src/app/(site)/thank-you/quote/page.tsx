import type { Metadata } from "next";
import { ContentNeeded } from "@/components/media-slot";
import { ButtonLink, Section } from "@/components/section";

export const metadata: Metadata = {
  title: "Thank you",
  description: "Your merchandise quote request has been sent to Edge Isle.",
  robots: { index: false },
};

export default function ThankYouQuotePage() {
  return (
    <Section id="thank-you" level={1} title="Thank you">
      <ContentNeeded className="mb-8">
        Confirmation wording, quote reference and items summary (brief suggests a priced quote
        within 1 business day, Edge Isle to confirm). Shown from M9
      </ContentNeeded>
      <ButtonLink href="/merchandise">Back to merchandise</ButtonLink>
    </Section>
  );
}
