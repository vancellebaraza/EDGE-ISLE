import type { Metadata } from "next";
import Link from "next/link";
import { MediaSlot } from "@/components/media-slot";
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
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {MERCH_CATEGORIES.map((category) => (
            <li key={category.slug}>
              <Link href={`/merchandise/${category.slug}`} className="block">
                <MediaSlot
                  aspect="aspect-square"
                  label={`${category.title} product photo, 1:1, supplied by Edge Isle`}
                />
                <h2 className="mt-3 !text-3xl">{category.title}</h2>
                <p className="mt-1 text-grey-700">{category.products.join(", ")}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="collections" title="Collections" tone="grey">
        <ul className="grid gap-4 sm:grid-cols-2">
          {MERCH_COLLECTIONS.map((collection) => (
            <li key={collection} className="border border-grey-25 bg-paper p-5 font-semibold">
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
