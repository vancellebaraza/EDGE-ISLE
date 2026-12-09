import type { Metadata } from "next";
import { notFound } from "next/navigation";

// No posts exist yet (no Sanity until M1/M11), so every slug is unknown.
export const dynamicParams = true;

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Insights",
    description: "Event recaps, campaign stories and marketing tips from Edge Isle.",
    robots: { index: false },
  };
}

export default function InsightPostPage() {
  notFound();
}
