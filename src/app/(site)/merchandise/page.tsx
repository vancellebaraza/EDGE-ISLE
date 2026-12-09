import type { Metadata } from "next";
import { MediaCard } from "@/components/media-card";
import { ButtonLink, Section } from "@/components/section";
import { MERCH_CATEGORIES, MERCH_COLLECTIONS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Merchandise",
  description:
    "Branded merchandise catalogue: apparel, accessories, gifts and packs, and display and spaces. Browse, build a quote basket and request a quote.",
};

export default function MerchandisePage() {
  return (
    <>
      <Section id="categories" level={1} title="Merchandise">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MERCH_CATEGORIES.map((category) => (
            <li key={category.slug}>
              {/* Photo needed: <category> product photo, 1:1 (docs/content-gaps.md #21). Pass `image` when supplied. */}
              <MediaCard
                as="h2"
                href={`/merchandise/${category.slug}`}
                label="Merchandise"
                title={category.title}
                description={category.products.join(", ")}
                aspect="aspect-square"
              />
            </li>
          ))}
        </ul>
      </Section>

      <Section id="collections" title="Collections" tone="white">
        <ul className="grid gap-4 sm:grid-cols-2">
          {MERCH_COLLECTIONS.map((collection) => (
            <li key={collection} className="glass p-5 font-medium">
              {collection}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="quote" title="Request a Quote" tone="black">
        <ButtonLink href="/merchandise/quote">Quote basket</ButtonLink>
      </Section>
    </>
  );
}
