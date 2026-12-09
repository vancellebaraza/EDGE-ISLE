import type { Metadata } from "next";
import { NotFoundContent } from "@/components/not-found-content";
import { SiteShell } from "@/components/site/site-shell";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

// Used for URLs that match no route. It renders under the root layout, not (site),
// so it brings its own shell. Unknown slugs inside (site) use (site)/not-found.tsx.
export default function NotFound() {
  return (
    <SiteShell>
      <NotFoundContent />
    </SiteShell>
  );
}
