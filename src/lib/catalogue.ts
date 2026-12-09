import { MERCH_CATEGORIES, type MerchCategorySlug } from "@/lib/constants";

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export interface CatalogueProduct {
  /** PROPOSED slug, derived from the brief's product name (docs/content-gaps.md). */
  slug: string;
  name: string;
  categorySlug: MerchCategorySlug;
  categoryTitle: string;
}

/** Product types named in the brief. Real products arrive from Sanity in M1/M8. */
export const PRODUCTS: readonly CatalogueProduct[] = MERCH_CATEGORIES.flatMap((category) =>
  category.products.map((name) => ({
    slug: slugify(name),
    name,
    categorySlug: category.slug,
    categoryTitle: category.title,
  })),
);

export function findCategory(slug: string) {
  return MERCH_CATEGORIES.find((c) => c.slug === slug);
}

export function findProduct(categorySlug: string, productSlug: string) {
  return PRODUCTS.find((p) => p.categorySlug === categorySlug && p.slug === productSlug);
}
