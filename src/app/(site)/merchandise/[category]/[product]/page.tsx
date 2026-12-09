import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContentNeeded, MediaSlot } from "@/components/media-slot";
import { Section } from "@/components/section";
import { PRODUCTS, findProduct } from "@/lib/catalogue";

type Props = { params: Promise<{ category: string; product: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ category: p.categorySlug, product: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, product: productSlug } = await params;
  const product = findProduct(category, productSlug);
  if (!product) return {};
  return {
    title: `${product.name} (${product.categoryTitle})`,
    description: `Branded ${product.name.toLowerCase()} from Edge Isle. Add to your quote basket and request a quote.`,
  };
}

// Fields come from the brief's product page spec. Edge Isle still owes the actual values.
const DETAILS = [
  "Description",
  "Colour options",
  "Sizes",
  "Branding methods offered",
  "Minimum order quantity",
  "Typical lead time",
] as const;

export default async function ProductPage({ params }: Props) {
  const { category, product: productSlug } = await params;
  const product = findProduct(category, productSlug);
  if (!product) notFound();

  return (
    <>
      <Section id="product" level={1} title={product.name} eyebrow={product.categoryTitle}>
        <p className="mb-6">
          <Link href={`/merchandise/${product.categorySlug}`} className="font-semibold underline">
            Back to {product.categoryTitle}
          </Link>
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <MediaSlot
            aspect="aspect-square"
            label={`${product.name}, plain photo, 1:1, supplied by Edge Isle`}
          />
          <MediaSlot
            aspect="aspect-square"
            label={`${product.name}, branded mock-up, 1:1, supplied by Edge Isle`}
          />
        </div>
      </Section>

      <Section id="details" title="Details" tone="grey">
        <ul className="space-y-3">
          {DETAILS.map((field) => (
            <li key={field}>
              <ContentNeeded>
                {field} for {product.name} (to be supplied by Edge Isle)
              </ContentNeeded>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="add-to-quote" title="Add to quote">
        {/* Quote basket (Zustand) is built in M9; this is the static shell. */}
        <div className="flex flex-wrap items-end gap-4">
          <div>
            <label htmlFor="quantity" className="mb-1 block font-medium">
              Quantity
            </label>
            <input
              id="quantity"
              type="number"
              min={1}
              defaultValue={1}
              disabled
              className="h-12 w-28 rounded-lg border border-ink/30 bg-white/60 px-3"
            />
          </div>
          <button
            type="button"
            disabled
            className="min-h-12 rounded-full bg-brand px-6 py-3 font-medium text-ink opacity-50"
          >
            Add to quote
          </button>
        </div>
      </Section>
    </>
  );
}
