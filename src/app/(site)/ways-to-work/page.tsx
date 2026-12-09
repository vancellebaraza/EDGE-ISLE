import type { Metadata } from "next";
import { ContentNeeded } from "@/components/media-slot";
import { ButtonLink, Section } from "@/components/section";
import { WAYS_TO_WORK, WAYS_TO_WORK_NOTE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Ways to work with us",
  description:
    "Five ways to work with Edge Isle: single project, branding and production, campaign, event and activation, or ongoing support. Scope and fees agreed per engagement.",
};

export default function WaysToWorkPage() {
  return (
    <>
      <Section id="ways" level={1} title="Ways to work with us">
        <ul className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WAYS_TO_WORK.map((way) => (
            <li key={way.slug} className="border-t-4 border-brand bg-grey-100 p-6">
              <h2 className="mb-3 !text-3xl">{way.title}</h2>
              <ContentNeeded className="mb-4">
                Summary and who it suits, from the 2025 Agency Profile (not yet supplied)
              </ContentNeeded>
              <ButtonLink href={`/start-a-project?type=${way.slug}`} variant="secondary">
                Start a project
              </ButtonLink>
            </li>
          ))}
        </ul>
        <p className="font-semibold">{WAYS_TO_WORK_NOTE}</p>
      </Section>
    </>
  );
}
