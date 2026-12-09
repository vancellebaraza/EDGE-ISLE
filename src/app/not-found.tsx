import type { Metadata } from "next";
import { SiteShell } from "@/components/site/site-shell";
import { ButtonLink, Section } from "@/components/section";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

// Lives under the root layout (not (site)), so it brings its own shell.
export default function NotFound() {
  return (
    <SiteShell>
      <Section id="not-found" level={1} title="Page not found">
        <p className="mb-8 max-w-prose">We couldn&apos;t find that page.</p>
        <div className="flex flex-wrap gap-4">
          <ButtonLink href="/work">View our work</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Contact
          </ButtonLink>
        </div>
      </Section>
    </SiteShell>
  );
}
