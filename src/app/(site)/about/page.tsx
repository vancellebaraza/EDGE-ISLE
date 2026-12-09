import type { Metadata } from "next";
import Image from "next/image";
import { ContentNeeded } from "@/components/media-slot";
import { Section } from "@/components/section";
import { BRAND_STORY, PARTNERS, PROCESS_STEPS, VALUES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About",
  description:
    "Edge Isle replaces many suppliers with one brief and one point of contact, so design, production and delivery match across every channel.",
};

export default function AboutPage() {
  return (
    <>
      {/* 1. Brand story */}
      <Section id="story" level={1} title="About Edge Isle" eyebrow="Brand story">
        <p className="max-w-prose text-lg">{BRAND_STORY}</p>
      </Section>

      {/* 2. One-partner value proposition: many suppliers vs one Edge Isle team */}
      <Section id="comparison" title="Many suppliers vs one Edge Isle team" tone="grey">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="border border-grey-25 bg-paper p-6">
            <h3 className="mb-3">Many suppliers</h3>
            <p>
              A designer, a printer, an event planner and a photographer, with mixed messages and
              uneven quality.
            </p>
          </div>
          <div className="bg-ink p-6 text-white">
            <h3 className="mb-3">One Edge Isle team</h3>
            <p>
              One brief and one point of contact, so design, production and delivery match across
              every channel.
            </p>
          </div>
        </div>
      </Section>

      {/* 3. Values */}
      <Section id="values" title="Values">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {VALUES.map((value) => (
            <li
              key={value}
              className="border-t-4 border-brand pt-3 font-display text-2xl font-semibold"
            >
              {value}
            </li>
          ))}
        </ul>
      </Section>

      {/* 4. Leadership */}
      <Section id="leadership" title="Leadership" tone="grey">
        <div className="grid items-start gap-8 md:grid-cols-[16rem_1fr]">
          <div className="relative aspect-square w-full max-w-64">
            <Image
              src="/images/team/mark-macharia-interim.jpg"
              alt="Mark Macharia, Founder and CEO of Edge Isle"
              fill
              sizes="256px"
              className="object-cover"
            />
          </div>
          <div>
            <h3>Mark Macharia</h3>
            <p className="mb-4 font-semibold">Founder and CEO</p>
            <ContentNeeded>
              80-word bio and a new high-resolution photo (the photo shown is a low-resolution
              interim from the 2020 profile)
            </ContentNeeded>
          </div>
        </div>
      </Section>

      {/* 5. Five-step process */}
      <Section id="process" title="Our process">
        <ol className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PROCESS_STEPS.map((step, i) => (
            <li key={step} className="border-t-4 border-ink pt-3">
              <span className="font-display text-xl font-semibold text-grey-700">0{i + 1}</span>
              <h3 className="mt-1">{step}</h3>
            </li>
          ))}
        </ol>
        <ContentNeeded>
          Descriptions of the five steps from the 2025 Agency Profile (not yet supplied)
        </ContentNeeded>
      </Section>

      {/* 6. Partners (never clients) */}
      <Section id="partners" title="Partners on our projects" tone="grey">
        <p className="mb-4 max-w-prose">
          These organisations are partners on our projects, not clients.
        </p>
        <ul className="flex flex-wrap gap-x-8 gap-y-2 font-semibold">
          {PARTNERS.map((partner) => (
            <li key={partner}>{partner}</li>
          ))}
        </ul>
      </Section>
    </>
  );
}
