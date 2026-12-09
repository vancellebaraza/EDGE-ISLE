import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentNeeded } from "@/components/media-slot";
import { Section } from "@/components/section";
import { INSIGHTS_LIVE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Insights",
  description: "Event recaps, campaign stories and marketing tips from Edge Isle.",
};

// Insights launches with 4+ posts (brief).
// Known: on `next start` a notFound() thrown inside a page returns status 404 but an empty HTML
// body (the 404 UI renders after hydration). Only /insights and /insights/[slug] hit this and
// nothing links to them until 4+ posts exist. Revisit in M11. Below that the route is a 404 and the nav hides it.
export default function InsightsPage() {
  if (!INSIGHTS_LIVE) notFound();

  return (
    <Section id="insights" level={1} title="Insights">
      <ContentNeeded>Post list, built from Sanity in M11</ContentNeeded>
    </Section>
  );
}
