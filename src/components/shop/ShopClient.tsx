"use client";

import { useMemo, useState } from "react";
import Link from "@/lib/router";
import {
  Filter,
  Radio,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import type { ProductRow } from "@/types/store";
import { BRANDS, CATEGORIES } from "@/data/catalog";
import { useLang } from "@/i18n/LanguageContext";
import SplitWords from "@/components/ui/SplitWords";
import Reveal from "@/components/ui/Reveal";
import ProductCard from "@/components/ui/ProductCard";
import Blobs from "@/components/ui/Blobs";

const MAX_PRICE_CEIL = 22_000_000;

export default function ShopClient({
  initialProducts,
}: {
  initialProducts: ProductRow[];
}) {
  const { t, pick, fmt, fmtPrice } = useLang();

  const [category, setCategory] = useState("all");
  const [brand, setBrand] = useState("all");
  const [modulation, setModulation] = useState("all");
  const [licenseOnly, setLicenseOnly] = useState(false);
  const [discountedOnly, setDiscountedOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE_CEIL);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const resetAll = () => {
    setCategory("all");
    setBrand("all");
    setModulation("all");
    setLicenseOnly(false);
    setDiscountedOnly(false);
    setMaxPrice(MAX_PRICE_CEIL);
    setQuery("");
    setSort("featured");
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = initialProducts.filter((p) => {
      if (category !== "all" && p.categorySlug !== category) return false;
      if (brand !== "all" && p.brandSlug !== brand) return false;
      if (
        modulation !== "all" &&
        !p.modulation.toLowerCase().includes(modulation.toLowerCase())
      ) {
        return false;
      }
      if (licenseOnly && !p.licenseFree) return false;
      if (discountedOnly && !p.discountPercent) return false;
      if (p.price > maxPrice) return false;
      if (q) {
        const hay = `${p.nameFa} ${p.nameEn} ${p.nameAr} ${p.brandName} ${p.freqBand} ${p.sku}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "rating") return b.rating - a.rating;
      if (sort === "newest")
        return Number(b.isNewArrival) - Number(a.isNewArrival);
      return (
        Number(b.isFeatured) - Number(a.isFeatured) ||
        Number(b.isBestSeller) - Number(a.isBestSeller)
      );
    });
  }, [
    initialProducts,
    category,
    brand,
    modulation,
    licenseOnly,
    discountedOnly,
    maxPrice,
    query,
    sort,
  ]);

  const FilterPanel = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 text-sm font-extrabold text-[var(--fg)]">
          <SlidersHorizontal className="size-4 text-[var(--accent)]" />
          {t.shop.filters}
        </span>
        <button
          type="button"
          onClick={resetAll}
          className="inline-flex items-center gap-1 text-xs font-bold text-[var(--accent)] hover:underline"
        >
          <RotateCcw className="size-3" />
          {t.shop.resetFilters}
        </button>
      </div>

      {/* Category */}
      <div>
        <div className="text-xs font-bold text-[var(--muted)]">
          {t.shop.category}
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setCategory("all")}
            className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
              category === "all"
                ? "bg-[var(--accent)] text-[var(--accent-fg)]"
                : "border border-[var(--border)] bg-[var(--surface-2)] text-[var(--fg)] hover:border-[var(--accent)]"
            }`}
          >
            {t.shop.allCategories}
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => setCategory(c.slug)}
              className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                category === c.slug
                  ? "bg-[var(--accent)] text-[var(--accent-fg)]"
                  : "border border-[var(--border)] bg-[var(--surface-2)] text-[var(--fg)] hover:border-[var(--accent)]"
              }`}
            >
              {pick(c.nameFa, c.nameEn, c.nameAr)}
            </button>
          ))}
        </div>
      </div>

      {/* Brand */}
      <div>
        <div className="text-xs font-bold text-[var(--muted)]">
          {t.shop.brand}
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setBrand("all")}
            className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
              brand === "all"
                ? "bg-[var(--accent-2)] text-[#070b0e]"
                : "border border-[var(--border)] bg-[var(--surface-2)] text-[var(--fg)]"
            }`}
          >
            {t.shop.allBrands}
          </button>
          {BRANDS.map((b) => (
            <button
              key={b.slug}
              type="button"
              onClick={() => setBrand(b.slug)}
              className={`font-latin rounded-full px-3 py-1.5 text-xs font-bold transition ${
                brand === b.slug
                  ? "bg-[var(--accent-2)] text-[#070b0e]"
                  : "border border-[var(--border)] bg-[var(--surface-2)] text-[var(--fg)]"
              }`}
            >
              {b.name}
            </button>
          ))}
        </div>
      </div>

      {/* Modulation */}
      <div>
        <div className="text-xs font-bold text-[var(--muted)]">
          {t.shop.modulation}
        </div>
        <select
          value={modulation}
          onChange={(e) => setModulation(e.target.value)}
          className="mt-2 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-2)] px-3 py-2.5 text-xs font-bold text-[var(--fg)] focus:border-[var(--accent)] focus:outline-none"
        >
          <option value="all">{t.shop.allModulations}</option>
          <option value="DMR">DMR Digital</option>
          <option value="Analog">Analog FM</option>
          <option value="PMR446">PMR446</option>
          <option value="Marine">Marine VHF</option>
        </select>
      </div>

      {/* Max Price Slider */}
      <div>
        <div className="flex items-center justify-between text-xs font-bold">
          <span className="text-[var(--muted)]">{t.shop.maxPrice}</span>
          <span className="text-[var(--fg)]">{fmtPrice(maxPrice)}</span>
        </div>
        <input
          type="range"
          min={1500000}
          max={MAX_PRICE_CEIL}
          step={500000}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="mt-3 w-full accent-[var(--accent)]"
        />
      </div>

      {/* Toggles */}
      <div className="space-y-2.5 border-t border-[var(--border)] pt-4">
        <label className="flex cursor-pointer items-center justify-between text-xs font-bold text-[var(--fg)]">
          <span>{t.shop.licenseOnly}</span>
          <input
            type="checkbox"
            checked={licenseOnly}
            onChange={(e) => setLicenseOnly(e.target.checked)}
            className="size-4 accent-[var(--accent-2)]"
          />
        </label>
        <label className="flex cursor-pointer items-center justify-between text-xs font-bold text-[var(--fg)]">
          <span>{t.shop.discountedOnly}</span>
          <input
            type="checkbox"
            checked={discountedOnly}
            onChange={(e) => setDiscountedOnly(e.target.checked)}
            className="size-4 accent-[var(--accent)]"
          />
        </label>
      </div>
    </div>
  );

  return (
    <div className="pb-20">
      {/* UNIQUE CATALOG HERO: Frequency Spectrum Analyzer Composition */}
      <section className="relative overflow-hidden border-b border-[var(--border)] px-6 pb-14 pt-32 md:pt-40">
        <Blobs variant="c" className="opacity-60" />
        <div aria-hidden className="topo-grid absolute inset-0" />

        {/* Live Animated RF Spectrum Bars Backdrop */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 flex h-28 items-end justify-center gap-1.5 opacity-25 px-6"
        >
          {Array.from({ length: 36 }).map((_, i) => (
            <span
              key={i}
              className="anim-rise block w-1.5 rounded-t-full bg-gradient-to-t from-[var(--accent)] to-[var(--accent-2)]"
              style={{
                height: `${24 + ((i * 19) % 72)}%`,
                animationDelay: `${(i % 9) * 0.22}s`,
              }}
            />
          ))}
        </div>

        <div className="relative mx-auto max-w-7xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="font-mono inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/80 px-3.5 py-1.5 text-[11px] font-bold text-[var(--accent)] backdrop-blur-md">
                <Radio className="size-3.5" />
                {t.shop.eyebrow}
              </span>
              <h1 className="display mt-4 text-[clamp(2rem,4.8vw,3.8rem)] font-black text-[var(--fg)]">
                <SplitWords text={t.shop.title} />
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-base">
                {t.shop.sub}
              </p>
            </div>

            {/* Quick Category Pills */}
            <div className="flex flex-wrap gap-2 lg:max-w-md lg:justify-end">
              {CATEGORIES.slice(0, 6).map((c) => (
                <Link
                  key={c.slug}
                  href={`/category/${c.slug}`}
                  className="glass rounded-full px-3.5 py-1.5 text-xs font-bold text-[var(--fg)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  {pick(c.nameFa, c.nameEn, c.nameAr)}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Workspace */}
      <section className="mx-auto mt-10 max-w-7xl px-6">
        {/* Top Toolbar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-1 items-center gap-3">
            <div className="glass flex flex-1 max-w-md items-center gap-2.5 rounded-full px-4 py-2.5">
              <Search className="size-4 text-[var(--accent)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.nav.search}
                className="w-full bg-transparent text-xs font-medium text-[var(--fg)] placeholder:text-[var(--muted)] focus:outline-none sm:text-sm"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="text-[var(--muted)] hover:text-[var(--fg)]"
                >
                  <X className="size-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMobileFilterOpen((v) => !v)}
              className="glass inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold text-[var(--fg)] lg:hidden"
            >
              <Filter className="size-3.5 text-[var(--accent)]" />
              {t.shop.filters}
            </button>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs font-bold text-[var(--muted)]">
              <strong className="font-mono text-[var(--fg)]">
                {fmt(filtered.length)}
              </strong>{" "}
              {t.shop.resultsCount}
            </span>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label={t.shop.sortLabel}
              className="glass rounded-full px-4 py-2.5 text-xs font-bold text-[var(--fg)] focus:border-[var(--accent)] focus:outline-none"
            >
              <option value="featured">{t.shop.sortFeatured}</option>
              <option value="newest">{t.shop.sortNewest}</option>
              <option value="price-asc">{t.shop.sortPriceAsc}</option>
              <option value="price-desc">{t.shop.sortPriceDesc}</option>
              <option value="rating">{t.shop.sortRating}</option>
            </select>
          </div>
        </div>

        {/* Mobile Collapsible Filter Drawer */}
        {mobileFilterOpen && (
          <div className="surface-card mb-8 rounded-3xl p-6 lg:hidden">
            {FilterPanel}
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Desktop Integrated Filter Matrix */}
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="surface-card sticky top-28 rounded-3xl p-6">
              {FilterPanel}
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            {filtered.length === 0 ? (
              <div className="surface-card flex flex-col items-center justify-center rounded-3xl px-6 py-20 text-center">
                <Radio className="size-12 text-[var(--accent)] opacity-75" />
                <h3 className="mt-4 text-lg font-extrabold text-[var(--fg)]">
                  {t.shop.emptyTitle}
                </h3>
                <p className="mt-2 max-w-md text-xs leading-6 text-[var(--muted)]">
                  {t.shop.emptySub}
                </p>
                <button
                  type="button"
                  onClick={resetAll}
                  className="mt-6 rounded-full bg-[var(--accent)] px-6 py-2.5 text-xs font-bold text-[var(--accent-fg)]"
                >
                  {t.shop.resetFilters}
                </button>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((p, idx) => (
                  <Reveal key={p.id} delay={(idx % 3) * 0.06}>
                    <ProductCard product={p} />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
