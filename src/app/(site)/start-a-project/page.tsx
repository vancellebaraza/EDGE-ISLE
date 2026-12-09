import type { Metadata } from "next";
import { Suspense } from "react";
import { ProjectForm } from "@/components/forms/project-form";
import { Section } from "@/components/section";

export const metadata: Metadata = {
  title: "Start a project",
  description:
    "Tell Edge Isle what you need: strategy, creative, advertising, events, golf, merchandise or content. One short brief that arrives as a usable project brief.",
};

export default function StartAProjectPage() {
  return (
    <Section id="brief" level={1} title="Start a project" tone="black">
      {/* useSearchParams (pre-selected options) needs a Suspense boundary on a static page */}
      <Suspense fallback={null}>
        <ProjectForm />
      </Suspense>
    </Section>
  );
}
