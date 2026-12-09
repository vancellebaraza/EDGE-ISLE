import type { Metadata } from "next";
import { ContentNeeded } from "@/components/media-slot";
import { Section } from "@/components/section";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms of use for the Edge Isle Group Ltd website.",
};

export default function TermsPage() {
  return (
    <Section id="terms" level={1} title="Terms">
      <ContentNeeded>
        Terms text, to be drafted and reviewed by Edge Isle&apos;s lawyer before launch
      </ContentNeeded>
    </Section>
  );
}
