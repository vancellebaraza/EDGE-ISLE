import type { Metadata } from "next";
import { ContentNeeded } from "@/components/media-slot";
import { ButtonLink, Section } from "@/components/section";

export const metadata: Metadata = {
  title: "Thank you",
  description: "Your project brief has been sent to Edge Isle.",
  robots: { index: false },
};

export default function ThankYouProjectPage() {
  return (
    <Section id="thank-you" level={1} title="Thank you">
      <ContentNeeded className="mb-8">
        Confirmation wording and response time (brief suggests 1 business day, Edge Isle to
        confirm). The reference number (?ref=) is shown from M10
      </ContentNeeded>
      <ButtonLink href="/work">View our work</ButtonLink>
    </Section>
  );
}
