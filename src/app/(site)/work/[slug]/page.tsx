import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentNeeded, MediaSlot } from "@/components/media-slot";
import { ButtonLink, Section } from "@/components/section";
import { LAUNCH_CASE_STUDIES, whatsappUrl } from "@/lib/constants";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return LAUNCH_CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = LAUNCH_CASE_STUDIES.find((s) => s.slug === slug);
  if (!study) return {};
  return {
    title: `${study.title} case study`,
    description: `${study.title}: an Edge Isle case study.`,
  };
}

// Section order follows the brief's case study template.
const BLOCKS = [
  { id: "challenge", title: "Challenge", gap: "the challenge" },
  { id: "what-we-did", title: "What we did", gap: "what Edge Isle did and the deliverables" },
  { id: "results", title: "Results", gap: "the results" },
] as const;

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = LAUNCH_CASE_STUDIES.find((s) => s.slug === slug);
  if (!study) notFound();

  return (
    <>
      <Section id="client" level={1} title={study.title} eyebrow="Case study">
        <ContentNeeded>
          Client details, year and summary for {study.title} (case study facts not yet supplied)
        </ContentNeeded>
        <MediaSlot
          className="mt-6"
          aspect="aspect-video"
          label={`${study.title} hero photo, 16:9, supplied by Edge Isle`}
        />
      </Section>

      {BLOCKS.map((block, i) => (
        <Section
          key={block.id}
          id={block.id}
          title={block.title}
          tone={i % 2 === 0 ? "grey" : "white"}
        >
          <ContentNeeded>
            {study.title}: {block.gap} (not yet supplied)
          </ContentNeeded>
        </Section>
      ))}

      <Section id="gallery" title="Gallery">
        <div className="grid gap-4 sm:grid-cols-2">
          <MediaSlot label={`${study.title} gallery photo 1, supplied by Edge Isle`} />
          <MediaSlot label={`${study.title} gallery photo 2, supplied by Edge Isle`} />
        </div>
      </Section>

      <Section id="related-services" title="Related services" tone="white">
        <ContentNeeded>
          Which of the six services this project relates to (not yet supplied)
        </ContentNeeded>
      </Section>

      <Section id="enquire" title="Start a project" tone="black">
        <div className="flex flex-wrap gap-4">
          <ButtonLink href="/start-a-project">Start a project</ButtonLink>
          <ButtonLink
            href={whatsappUrl(
              `Hi Edge Isle, I saw your work on ${study.title} and would like something similar.`,
            )}
            variant="onDark"
          >
            Chat on WhatsApp
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
