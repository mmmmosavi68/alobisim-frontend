import { NextRequest, NextResponse } from "next/server";
import { PRODUCTS } from "@/data/store";

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const category = sp.get("category"); const brand = sp.get("brand");
  const q = (sp.get("q") || "").trim().toLocaleLowerCase();
  const minPrice = Number(sp.get("minPrice")); const maxPrice = Number(sp.get("maxPrice"));
  const licenseFree = sp.get("licenseFree"); const modulation = sp.get("modulation");
  const discounted = sp.get("discounted"); const sort = sp.get("sort") || "featured";
  let rows = PRODUCTS.filter((p) =>
    (!category || category === "all" || p.categorySlug === category) &&
    (!brand || brand === "all" || p.brandSlug === brand) &&
    (licenseFree !== "true" || p.licenseFree) &&
    (discounted !== "true" || p.discountPercent != null) &&
    (!modulation || modulation === "all" || p.modulation.toLowerCase().includes(modulation.toLowerCase())) &&
    (!sp.has("minPrice") || !Number.isFinite(minPrice) || p.price >= minPrice) &&
    (!sp.has("maxPrice") || !Number.isFinite(maxPrice) || p.price <= maxPrice) &&
    (!q || [p.nameFa,p.nameEn,p.nameAr,p.brandName,p.freqBand,p.sku].some((v) => v.toLocaleLowerCase().includes(q)))
  );
  rows = [...rows].sort((a,b) => sort === "price-asc" ? a.price-b.price : sort === "price-desc" ? b.price-a.price : sort === "rating" ? b.rating-a.rating || b.reviewCount-a.reviewCount : sort === "newest" ? Number(b.isNewArrival)-Number(a.isNewArrival) || b.id-a.id : Number(b.isFeatured)-Number(a.isFeatured) || Number(b.isBestSeller)-Number(a.isBestSeller) || a.id-b.id);
  return NextResponse.json({ products: rows, mode: "static-demo" });
}
