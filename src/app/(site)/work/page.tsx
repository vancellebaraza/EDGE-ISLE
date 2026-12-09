import type { Metadata } from "next";
import Link from "next/link";
import { MediaCard } from "@/components/media-card";
import { ContentNeeded } from "@/components/media-slot";
import { ButtonLink, Section } from "@/components/section";
import { LAUNCH_CASE_STUDIES, WORK_FILTERS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies from Edge Isle: Fusion Capital, National Cancer Institute, Toolkit iSkills, Maridady Motors, Namati and the Peace Golf Tournament.",
};

export default function WorkPage() {
  return (
    <>
      <Section id="work" level={1} title="Work">
        {/* Filter by capability. Links now; toggle buttons synced to ?filter= arrive in M7. */}
        <nav aria-label="Filter work by capability" className="mb-6">
          <ul className="flex flex-wrap gap-3">
            <li>
              <Link
                href="/work"
                className="glass inline-block rounded-full px-4 py-2 font-medium"
              >
                All
              </Link>
            </li>
            {WORK_FILTERS.map((filter) => (
              <li key={filter.value}>
                <Link
                  href={`/work?filter=${filter.value}`}
                  className="glass inline-block rounded-full px-4 py-2 font-medium"
                >
                  {filter.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <h2 className="sr-only">Case studies</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LAUNCH_CASE_STUDIES.map((study) => (
            <li key={study.slug}>
              {/* Photo needed: <client> case study photo, 4:3 (docs/content-gaps.md #21). Pass `image` when supplied. */}
              <MediaCard
                href={`/work/${study.slug}`}
                label="Case study"
                title={study.title}
                cta="View case study"
              />
            </li>
          ))}
        </ul>
      </Section>

      <Section id="clients" title="Clients" tone="white">
        <ContentNeeded>
          Client logo wall from the 2025 portfolio deck, shown only for clients who have given
          written permission
        </ContentNeeded>
      </Section>

      <Section id="enquire" title="Start a project" tone="black">
        <ButtonLink href="/start-a-project">Start a project</ButtonLink>
      </Section>
    </>
  );
}
