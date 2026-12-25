"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ProductRow } from "@/types/store";
import { useLang } from "@/i18n/LanguageContext";
import SectionHeading from "@/components/ui/SectionHeading";
import ProductCard from "@/components/ui/ProductCard";

export default function NewArrivalsRail({
  products,
}: {
  products: ProductRow[];
}) {
  const { t, dir } = useLang();
  const railRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef({ x: 0, scrollLeft: 0 });

  const items = products.filter((p) => p.isNewArrival);
  const list = items.length >= 4 ? items : products.slice(0, 6);

  const onScroll = () => {
    const el = railRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (max <= 0) {
      setProgress(0);
      return;
    }
    const raw = Math.abs(el.scrollLeft) / max;
    setProgress(Math.min(1, Math.max(0, raw)));
  };

  const scrollByStep = (direction: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    const step = Math.min(420, el.clientWidth * 0.78);
    el.scrollBy({
      left: direction * step * (dir === "rtl" ? -1 : 1),
      behavior: "smooth",
    });
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "touch") return;
    const el = railRef.current;
    if (!el) return;
    setDragging(true);
    dragStart.current = { x: e.clientX, scrollLeft: el.scrollLeft };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging || !railRef.current) return;
    const dx = e.clientX - dragStart.current.x;
    railRef.current.scrollLeft = dragStart.current.scrollLeft - dx;
  };

  const onPointerUp = () => setDragging(false);

  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow={t.home.newEyebrow}
            title={t.home.newTitle}
            sub={t.home.newSub}
          />

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollByStep(-1)}
              aria-label="Previous"
              className="glass grid size-11 place-items-center rounded-full text-[var(--fg)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              {dir === "rtl" ? (
                <ChevronRight className="size-5" />
              ) : (
                <ChevronLeft className="size-5" />
              )}
            </button>
            <button
              type="button"
              onClick={() => scrollByStep(1)}
              aria-label="Next"
              className="glass grid size-11 place-items-center rounded-full text-[var(--fg)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              {dir === "rtl" ? (
                <ChevronLeft className="size-5" />
              ) : (
                <ChevronRight className="size-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Rail */}
      <div
        ref={railRef}
        tabIndex={0}
        onScroll={onScroll}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") scrollByStep(dir === "rtl" ? -1 : 1);
          if (e.key === "ArrowLeft") scrollByStep(dir === "rtl" ? 1 : -1);
        }}
        className={`mt-10 flex gap-5 overflow-x-auto px-6 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory ${
          dragging ? "cursor-grabbing select-none" : "cursor-grab"
        }`}
      >
        <div className="mx-auto flex w-full max-w-7xl gap-5">
          {list.map((p) => (
            <div
              key={p.id}
              className="w-[82vw] shrink-0 snap-start sm:w-[320px] lg:w-[340px]"
            >
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </div>

      {/* Progress Hairline */}
      <div className="mx-auto mt-6 max-w-7xl px-6">
        <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--border)]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] transition-all duration-150"
            style={{
              width: `${Math.max(18, progress * 100)}%`,
            }}
          />
        </div>
      </div>
    </section>
  );
}
