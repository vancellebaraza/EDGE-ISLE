import { ButtonLink, Section } from "@/components/section";

/** 404 body: one h1, links back to Work and Contact (brief). Shell is supplied by the caller. */
export function NotFoundContent() {
  return (
    <Section id="not-found" level={1} title="Page not found">
      <p className="mb-8 max-w-prose">We couldn&apos;t find that page.</p>
      <div className="flex flex-wrap gap-4">
        <ButtonLink href="/work">View our work</ButtonLink>
        <ButtonLink href="/contact" variant="secondary">
          Contact
        </ButtonLink>
      </div>
    </Section>
  );
}
