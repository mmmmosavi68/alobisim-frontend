"use client";

import type { ProductRow } from "@/types/store";
import { useLang } from "@/i18n/LanguageContext";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/ui/MagneticButton";
import ProductCard from "@/components/ui/ProductCard";
import Reveal from "@/components/ui/Reveal";

export default function FeaturedShowcase({
  products,
}: {
  products: ProductRow[];
}) {
  const { t } = useLang();
  const featured = products.filter((p) => p.isFeatured);
  const lead = featured[0] || products[0];
  const supporting = (featured.length > 1 ? featured.slice(1, 4) : products.slice(1, 4));

  if (!lead) return null;

  return (
    <section className="relative px-6 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow={t.home.featuredEyebrow}
            title={t.home.featuredTitle}
            sub={t.home.featuredSub}
          />
          <Reveal delay={0.15}>
            <MagneticButton href="/shop" variant="ghost">
              {t.home.featuredAll}
            </MagneticButton>
          </Reveal>
        </div>

        {/* Asymmetric Editorial Bento Grid: 1 Dominant Flagship + 3 Curated Cards */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-6 lg:row-span-2">
            <ProductCard product={lead} featured className="h-full" />
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-6">
            {supporting.slice(0, 2).map((p, idx) => (
              <Reveal key={p.id} delay={0.1 + idx * 0.08}>
                <ProductCard product={p} />
              </Reveal>
            ))}
            {supporting[2] && (
              <Reveal delay={0.26} className="sm:col-span-2">
                <ProductCard product={supporting[2]} featured />
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
