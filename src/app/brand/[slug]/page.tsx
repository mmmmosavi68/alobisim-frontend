import { notFound } from "next/navigation";
import { getBrandBySlug } from "@/data/catalog";
import { PRODUCTS } from "@/data/store";
import BrandClient from "@/components/shop/BrandClient";

export default async function BrandPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);
  if (!brand) notFound();
  return <BrandClient brand={brand} products={PRODUCTS.filter((item) => item.brandSlug === slug)} />;
}
