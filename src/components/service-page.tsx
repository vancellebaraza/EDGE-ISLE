import Link from "next/link";
import { ContentNeeded, MediaSlot } from "@/components/media-slot";
import { ButtonLink, Section } from "@/components/section";
import { PARTNER_FOOTNOTE, type Service } from "@/lib/constants";

/** Service pages where the brief's specialist-partner footnote applies (production-led). TBC with Edge Isle. */
const FOOTNOTE_SLUGS = new Set([
  "events",
  "events/golf-tournaments",
  "branding-merchandise-production",
  "content-photography-video",
]);

const GOLF_BLOCKS = [
  {
    id: "golf-framework",
    title: "7-phase framework",
    gap: "the 7 phases (titles and descriptions)",
  },
  { id: "golf-formats", title: "Tournament formats", gap: "the tournament formats offered" },
  { id: "golf-sponsors", title: "Sponsor visibility", gap: "sponsor visibility options" },
  { id: "golf-portfolio", title: "Golf portfolio", gap: "golf case studies and photos" },
] as const;

/**
 * One template for all seven service pages, in the brief's order:
 * intro, what's included, relevant case studies, related merchandise or events, FAQ, enquiry CTA.
 */
export function ServicePage({ service }: { service: Service }) {
  const isGolf = service.slug === "events/golf-tournaments";
  const showFootnote = FOOTNOTE_SLUGS.has(service.slug);
  const related =
    service.slug === "branding-merchandise-production"
      ? {
          title: "Related merchandise",
          link: { href: "/merchandise", label: "View the catalogue" },
        }
      : service.slug === "events"
        ? {
            title: "Related events",
            link: { href: "/services/events/golf-tournaments", label: "Golf tournaments" },
          }
        : null;

  return (
    <>
      <Section id="intro" level={1} title={service.title} eyebrow={isGolf ? "Events" : undefined}>
        <ContentNeeded>
          Intro copy for this service (draft with Edge Isle, not yet supplied)
        </ContentNeeded>
        <MediaSlot
          className="mt-8"
          aspect="aspect-video"
          label={`${service.title} hero photo, 16:9, supplied by Edge Isle`}
        />
      </Section>

      <Section id="included" title="What's included" tone="grey">
        <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
          {service.included.map((item) => (
            <li key={item} className="border-b border-(--glass-border) py-2">
              {item}
            </li>
          ))}
        </ul>
      </Section>

      {isGolf
        ? GOLF_BLOCKS.map((block) => (
            <Section key={block.id} id={block.id} title={block.title}>
              <ContentNeeded>
                Details of {block.gap}, from the 2025 Agency Profile (not yet supplied)
              </ContentNeeded>
            </Section>
          ))
        : null}

      <Section id="case-studies" title="Relevant case studies">
        <ContentNeeded>
          Related case studies are linked here once the six launch case studies have their facts
        </ContentNeeded>
        <p className="mt-4">
          <Link href="/work" className="font-semibold underline">
            View all work
          </Link>
        </p>
      </Section>

      {related ? (
        <Section id="related" title={related.title} tone="grey">
          <ButtonLink href={related.link.href} variant="secondary">
            {related.link.label}
          </ButtonLink>
        </Section>
      ) : null}

      <Section id="faq" title="FAQ">
        <ContentNeeded>
          FAQs for this service (draft with Edge Isle, not yet supplied)
        </ContentNeeded>
      </Section>

      <Section id="enquire" title="Start a project" tone="black">
        <div className="flex flex-wrap gap-4">
          <ButtonLink href={`/start-a-project?service=${service.slug.split("/").pop()}`}>
            Start a project
          </ButtonLink>
          <ButtonLink href="/contact" variant="onDark">
            Contact
          </ButtonLink>
        </div>
        {showFootnote ? (
          <p className="mt-8 max-w-prose text-sm text-grey">{PARTNER_FOOTNOTE}</p>
        ) : null}
      </Section>
    </>
  );
}
