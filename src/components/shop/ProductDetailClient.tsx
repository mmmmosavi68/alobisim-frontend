"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BatteryCharging,
  Check,
  Heart,
  Minus,
  Plus,
  Radio,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  Zap,
} from "lucide-react";
import type { ProductRow } from "@/types/store";
import { getCategoryBySlug } from "@/data/catalog";
import { useLang } from "@/i18n/LanguageContext";
import { useStore } from "@/context/StoreContext";
import MagneticButton from "@/components/ui/MagneticButton";
import ProductCard from "@/components/ui/ProductCard";
import Reveal from "@/components/ui/Reveal";
import GlassCard from "@/components/ui/GlassCard";

export default function ProductDetailClient({
  product,
  related,
}: {
  product: ProductRow;
  related: ProductRow[];
}) {
  const { t, pick, fmt, fmtPrice } = useLang();
  const { addToCart, setCartOpen, toggleWishlist, isWishlisted } = useStore();

  const [activeImg, setActiveImg] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(
    product.variantsJson?.[0]?.id || "std"
  );
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const images = [product.imagePrimary, product.imageSecondary];
  const variants = product.variantsJson || [];
  const currentVariant =
    variants.find((v) => v.id === selectedVariant) || variants[0];
  const finalUnitPrice = product.price + (currentVariant?.priceDelta || 0);

  const cat = getCategoryBySlug(product.categorySlug);
  const name = pick(product.nameFa, product.nameEn, product.nameAr);
  const short = pick(product.shortFa, product.shortEn, product.shortAr);
  const desc = pick(product.descFa, product.descEn, product.descAr);
  const wishlisted = isWishlisted(product.id);

  const handleAdd = () => {
    addToCart(product, currentVariant?.id, qty);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="pb-24 pt-28 md:pt-36">
      <div className="mx-auto max-w-7xl px-6">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 text-xs font-semibold text-[var(--muted)]"
        >
          <Link href="/" className="hover:text-[var(--accent)]">
            {t.nav.home}
          </Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-[var(--accent)]">
            {t.nav.shop}
          </Link>
          {cat && (
            <>
              <span>/</span>
              <Link
                href={`/category/${cat.slug}`}
                className="hover:text-[var(--accent)]"
              >
                {pick(cat.nameFa, cat.nameEn, cat.nameAr)}
              </Link>
            </>
          )}
          <span>/</span>
          <span className="text-[var(--fg)]">{name}</span>
        </nav>

        {/* HARDWARE INSPECTION STAGE */}
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Studio Gallery (6 cols) */}
          <div className="lg:col-span-6">
            <div
              className="group relative aspect-square overflow-hidden rounded-[2.25rem] border border-[var(--border-strong)] shadow-2xl"
              style={{ background: "var(--card-img-bg)" }}
            >
              {/* Subtle orbital azimuth rings */}
              <div
                aria-hidden
                className="anim-spin pointer-events-none absolute inset-10 rounded-full border border-dashed border-amber-400/20"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(245,158,11,0.35) 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }}
              />

              <img
                src={images[activeImg]}
                alt={name}
                className="relative z-10 h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-[1.06]"
              />

              {/* Live Hardware Telemetry Strip */}
              <div className="absolute inset-x-5 bottom-5 z-20 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/65 px-3.5 py-1.5 text-xs font-bold text-amber-300 backdrop-blur-md">
                  <Radio className="size-3.5" />
                  {product.freqBand}
                </span>
                <span className="font-mono rounded-full border border-white/15 bg-black/65 px-3.5 py-1.5 text-xs font-bold text-emerald-300 backdrop-blur-md">
                  {product.modulation} · {product.ipRating}
                </span>
              </div>
            </div>

            {/* Thumbnail Switcher */}
            <div className="mt-4 grid grid-cols-2 gap-4">
              {images.map((src, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImg(idx)}
                  className={`flex items-center gap-3 rounded-2xl border p-2.5 text-start transition ${
                    activeImg === idx
                      ? "border-[var(--accent)] bg-[var(--accent)]/10"
                      : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <img
                    src={src}
                    alt=""
                    className="size-14 rounded-xl bg-[#0d141b] object-cover"
                  />
                  <span className="text-xs font-bold text-[var(--fg)]">
                    {idx === 0 ? t.product.primaryView : t.product.secondaryView}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Specifications & Purchase Console (6 cols) */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Link
                  href={`/brand/${product.brandSlug}`}
                  className="font-latin rounded-full bg-[var(--accent)]/15 px-3.5 py-1 text-xs font-black uppercase tracking-widest text-[var(--accent)]"
                >
                  {product.brandName}
                </Link>
                <span className="font-mono text-xs text-[var(--muted)]">
                  {t.product.sku}: {product.sku}
                </span>
              </div>

              <div className="inline-flex items-center gap-1.5 text-xs font-bold">
                <Star className="size-4 fill-amber-400 text-amber-400" />
                <span className="font-mono text-[var(--fg)]">
                  {product.rating.toFixed(1)}
                </span>
                <span className="text-[var(--muted)]">
                  ({fmt(product.reviewCount)} {t.product.reviews})
                </span>
              </div>
            </div>

            <h1 className="display mt-4 text-2xl font-black text-[var(--fg)] sm:text-3xl md:text-4xl">
              {name}
            </h1>

            <p className="mt-3 text-sm leading-7 text-[var(--muted)] sm:text-base">
              {short}
            </p>

            {/* Quick RF KPI Strip */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3.5">
                <div className="text-[11px] text-[var(--muted)]">
                  {t.product.power}
                </div>
                <div className="font-mono mt-1 flex items-center gap-1.5 text-sm font-black text-[var(--fg)]">
                  <Zap className="size-3.5 text-[var(--accent)]" />
                  {product.powerOutput}
                </div>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3.5">
                <div className="text-[11px] text-[var(--muted)]">
                  {t.product.range}
                </div>
                <div className="font-mono mt-1 text-sm font-black text-[var(--fg)]">
                  {product.rangeKm}
                </div>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3.5">
                <div className="text-[11px] text-[var(--muted)]">
                  {t.product.channels}
                </div>
                <div className="font-mono mt-1 text-sm font-black text-[var(--fg)]">
                  {fmt(product.channels)} CH
                </div>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3.5">
                <div className="text-[11px] text-[var(--muted)]">
                  {t.product.battery}
                </div>
                <div className="font-mono mt-1 flex items-center gap-1.5 text-sm font-black text-[var(--fg)]">
                  <BatteryCharging className="size-3.5 text-[var(--accent-2)]" />
                  {product.batteryMah} mAh
                </div>
              </div>
            </div>

            {/* Pricing Block */}
            <div className="mt-7 flex flex-wrap items-baseline gap-4 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <div>
                {product.originalPrice && (
                  <div className="text-xs text-[var(--muted)] line-through">
                    {fmtPrice(product.originalPrice + (currentVariant?.priceDelta || 0))}
                  </div>
                )}
                <div className="text-2xl font-black text-[var(--fg)] sm:text-3xl">
                  {fmtPrice(finalUnitPrice)}
                </div>
              </div>

              {product.discountPercent && (
                <span className="font-mono rounded-full bg-rose-500/15 px-3 py-1 text-xs font-extrabold text-rose-400">
                  -{fmt(product.discountPercent)}%
                </span>
              )}

              {product.licenseFree && (
                <span className="ms-auto inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-[var(--accent-2)]">
                  <ShieldCheck className="size-4" />
                  {t.product.licenseFree}
                </span>
              )}
            </div>

            {/* Variant / Kit Selector */}
            {variants.length > 0 && (
              <div className="mt-6">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[var(--muted)]">
                  {t.product.variantSelect}
                </div>
                <div className="mt-3 grid gap-2.5">
                  {variants.map((v) => {
                    const active = currentVariant?.id === v.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setSelectedVariant(v.id)}
                        className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-start text-xs font-bold transition sm:text-sm ${
                          active
                            ? "border-[var(--accent)] bg-[var(--accent)]/12 text-[var(--fg)]"
                            : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--border-strong)]"
                        }`}
                      >
                        <span>{pick(v.labelFa, v.labelEn, v.labelAr)}</span>
                        <span className="font-mono text-xs text-[var(--accent)]">
                          {v.priceDelta > 0 ? `+${fmtPrice(v.priceDelta)}` : "✓"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity + Magnetic Add To Cart */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <div className="glass inline-flex items-center rounded-full px-2 py-1.5">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="grid size-9 place-items-center rounded-full text-[var(--fg)] hover:bg-[var(--surface-2)]"
                >
                  <Minus className="size-4" />
                </button>
                <span className="font-mono min-w-10 text-center text-sm font-black">
                  {fmt(qty)}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="grid size-9 place-items-center rounded-full text-[var(--fg)] hover:bg-[var(--surface-2)]"
                >
                  <Plus className="size-4" />
                </button>
              </div>

              <MagneticButton
                onClick={handleAdd}
                variant={added ? "emerald" : "primary"}
                size="lg"
                arrow={false}
                className="flex-1 min-w-[200px]"
              >
                {added ? (
                  <>
                    <Check className="size-5" />
                    {t.product.added}
                  </>
                ) : (
                  <>
                    <ShoppingBag className="size-5" />
                    {t.product.addToCart}
                  </>
                )}
              </MagneticButton>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label={
                  wishlisted ? t.product.removeWishlist : t.product.addWishlist
                }
                className={`glass grid size-13 place-items-center rounded-full transition ${
                  wishlisted
                    ? "border-rose-400 bg-rose-500/15 text-rose-400"
                    : "text-[var(--fg)] hover:border-[var(--accent)]"
                }`}
              >
                <Heart className={`size-5 ${wishlisted ? "fill-current" : ""}`} />
              </button>
            </div>

            {added && (
              <div className="mt-3">
                <button
                  type="button"
                  onClick={() => setCartOpen(true)}
                  className="text-xs font-extrabold text-[var(--accent-2)] underline"
                >
                  {t.nav.cart} →
                </button>
              </div>
            )}

            {/* Guarantees */}
            <div className="mt-8 grid gap-3 border-t border-[var(--border)] pt-6 sm:grid-cols-3">
              {[
                { icon: ShieldCheck, label: t.product.guarantee1 },
                { icon: Radio, label: t.product.guarantee2 },
                { icon: Truck, label: t.product.guarantee3 },
              ].map((g, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 text-xs font-semibold text-[var(--muted)]"
                >
                  <g.icon className="size-4 shrink-0 text-[var(--accent)]" />
                  <span>{g.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Technical Specs Table + Field Performance */}
        <div className="mt-20 grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <GlassCard className="p-6 sm:p-8" tilt={0}>
              <h2 className="text-xl font-black text-[var(--fg)]">
                {t.product.specsTitle}
              </h2>
              <div className="mt-6 divide-y divide-[var(--border)]">
                {(product.specsJson || []).map((row, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 gap-2 py-3.5 sm:grid-cols-2"
                  >
                    <span className="text-xs font-bold text-[var(--muted)]">
                      {pick(row.labelFa, row.labelEn, row.labelAr)}
                    </span>
                    <span className="text-xs font-extrabold text-[var(--fg)] sm:text-sm">
                      {pick(row.valueFa, row.valueEn, row.valueAr)}
                    </span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-5">
            <GlassCard className="h-full p-6 sm:p-8" tilt={0}>
              <h2 className="text-xl font-black text-[var(--fg)]">
                {t.product.descTitle}
              </h2>
              <p className="mt-5 whitespace-pre-line text-sm leading-8 text-[var(--muted)]">
                {desc}
              </p>
            </GlassCard>
          </Reveal>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-24">
            <h2 className="text-2xl font-black text-[var(--fg)]">
              {t.product.relatedTitle}
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((rp) => (
                <ProductCard key={rp.id} product={rp} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
