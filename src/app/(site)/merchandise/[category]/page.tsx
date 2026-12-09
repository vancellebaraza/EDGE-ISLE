import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MediaCard } from "@/components/media-card";
import { ButtonLink, Section } from "@/components/section";
import { PRODUCTS, findCategory } from "@/lib/catalogue";
import { MERCH_CATEGORIES, MERCH_COLLECTIONS } from "@/lib/constants";

type Props = { params: Promise<{ category: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return MERCH_CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: slug } = await params;
  const category = findCategory(slug);
  if (!category) return {};
  return {
    title: `${category.title} merchandise`,
    description: `Branded ${category.title.toLowerCase()} from Edge Isle: ${category.products.join(", ").toLowerCase()}.`,
  };
}

export default async function MerchCategoryPage({ params }: Props) {
  const { category: slug } = await params;
  const category = findCategory(slug);
  if (!category) notFound();
  const products = PRODUCTS.filter((p) => p.categorySlug === category.slug);

  return (
    <>
      <Section id="products" level={1} title={category.title} eyebrow="Merchandise">
        <p className="text-muted-ui mb-4">
          Filter by collection (arrives with the catalogue build):
        </p>
        <ul className="mb-6 flex flex-wrap gap-3" aria-label="Collections">
          {MERCH_COLLECTIONS.map((collection) => (
            <li key={collection} className="glass rounded-full px-4 py-2 font-medium">
              {collection}
            </li>
          ))}
        </ul>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <li key={product.slug}>
              {/* Photo needed: <product> plain and branded mock-up, 1:1 (docs/content-gaps.md #21). Pass `image` when supplied. */}
              <MediaCard
                as="h2"
                href={`/merchandise/${category.slug}/${product.slug}`}
                label={category.title}
                title={product.name}
                aspect="aspect-square"
              />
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
