import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MediaSlot } from "@/components/media-slot";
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
              <Link href={`/merchandise/${category.slug}/${product.slug}`} className="glass block p-3">
                <MediaSlot
                  aspect="aspect-square"
                  label={`${product.name} photo, plain and branded mock-up, 1:1, supplied by Edge Isle`}
                />
                <h2 className="mt-3 px-1 pb-1 !text-3xl">{product.name}</h2>
              </Link>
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
