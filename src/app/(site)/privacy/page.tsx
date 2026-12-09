import type { Metadata } from "next";
import { ContentNeeded } from "@/components/media-slot";
import { Section } from "@/components/section";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "How Edge Isle Group Ltd handles personal data, in line with the Kenya Data Protection Act 2019.",
};

export default function PrivacyPage() {
  return (
    <Section id="privacy" level={1} title="Privacy policy">
      <ContentNeeded>
        Privacy policy text under the Kenya Data Protection Act 2019, to be drafted and reviewed by
        Edge Isle&apos;s lawyer before launch
      </ContentNeeded>
    </Section>
  );
}
