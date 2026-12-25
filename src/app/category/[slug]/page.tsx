import { notFound } from "next/navigation";
import { getCategoryBySlug } from "@/data/catalog";
import { PRODUCTS } from "@/data/store";
import CategoryClient from "@/components/shop/CategoryClient";

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();
  return <CategoryClient category={category} products={PRODUCTS.filter((item) => item.categorySlug === slug)} />;
}
