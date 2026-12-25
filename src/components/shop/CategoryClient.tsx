"use client";

import Link from "next/link";
import { Compass } from "lucide-react";
import type { ProductRow } from "@/types/store";
import { CATEGORIES, type CategoryMeta } from "@/data/catalog";
import { useLang } from "@/i18n/LanguageContext";
import SplitWords from "@/components/ui/SplitWords";
import Reveal from "@/components/ui/Reveal";
import ProductCard from "@/components/ui/ProductCard";

export default function CategoryClient({
  category,
  products,
}: {
  category: CategoryMeta;
  products: ProductRow[];
}) {
  const { t, pick, fmt } = useLang();

  const accentColor =
    category.accent === "emerald"
      ? "#10b981"
      : category.accent === "ice"
        ? "#38bdf8"
        : "#f59e0b";

  return (
    <div className="pb-20">
      {/* UNIQUE CATEGORY HERO: Topographic Terrain Contour Stage */}
      <section className="relative overflow-hidden border-b border-[var(--border)] px-6 pb-16 pt-32 md:pt-40">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            background: `radial-gradient(900px 420px at 70% 10%, ${accentColor}, transparent 65%)`,
          }}
        />
        {/* SVG Topographic Contours */}
        <svg
          aria-hidden
          viewBox="0 0 1200 320"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-full w-full opacity-20"
          preserveAspectRatio="none"
        >
          {[0, 1, 2, 3, 4].map((ring) => (
            <path
              key={ring}
              d={`M-50 ${220 + ring * 22} Q 300 ${120 + ring * 18}, 600 ${200 + ring * 16} T 1250 ${160 + ring * 20}`}
              fill="none"
              stroke={accentColor}
              strokeWidth="1.5"
              strokeDasharray={ring % 2 === 0 ? "none" : "6 6"}
            />
          ))}
        </svg>

        <div className="relative mx-auto max-w-7xl">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="font-mono inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-bold"
              style={{
                borderColor: `${accentColor}66`,
                color: accentColor,
                backgroundColor: `${accentColor}15`,
              }}
            >
              <Compass className="size-3.5" />
              {category.freqLabel}
            </span>
            <span className="font-mono text-xs text-[var(--muted)]">
              {fmt(products.length)} {t.shop.resultsCount}
            </span>
          </div>

          <h1 className="display mt-5 text-[clamp(2.2rem,5.2vw,4.2rem)] font-black text-[var(--fg)]">
            <SplitWords text={pick(category.nameFa, category.nameEn, category.nameAr)} />
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-8 text-[var(--muted)] sm:text-base">
            {pick(category.descFa, category.descEn, category.descAr)}
          </p>

          {/* Sibling Category Quick Switcher */}
          <div className="mt-8 flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <Link
                key={c.slug}
                href={`/category/${c.slug}`}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  c.slug === category.slug
                    ? "bg-[var(--accent)] text-[var(--accent-fg)]"
                    : "glass text-[var(--fg)] hover:border-[var(--accent)]"
                }`}
              >
                {pick(c.nameFa, c.nameEn, c.nameAr)}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="mx-auto mt-12 max-w-7xl px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, idx) => (
            <Reveal key={p.id} delay={(idx % 3) * 0.08}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
