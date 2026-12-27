"use client";

import { useEffect, useState } from "react";
import Link from "@/lib/router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Radio, Search, X } from "lucide-react";
import type { ProductRow } from "@/types/store";
import { useStore } from "@/context/StoreContext";
import { useLang } from "@/i18n/LanguageContext";
import { EASE } from "@/lib/motion";

export default function SearchModal() {
  const { searchOpen, setSearchOpen } = useStore();
  const { t, pick, fmtPrice } = useLang();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<ProductRow[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!searchOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searchOpen, setSearchOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    const timer = window.setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `/api/products?q=${encodeURIComponent(query.trim())}`
        );
        const data = await res.json();
        setResults((data.products || []).slice(0, 6));
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 180);

    return () => clearTimeout(timer);
  }, [query, searchOpen]);

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          key="search-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSearchOpen(false)}
          className="fixed inset-0 z-[125] flex items-start justify-center bg-black/75 px-4 pt-20 backdrop-blur-md"
        >
          <motion.div
            key="search-panel"
            initial={{ opacity: 0, y: -24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.97 }}
            transition={{ duration: 0.35, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="surface-card w-full max-w-2xl overflow-hidden rounded-[2rem]"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-5 py-4">
              <Search className="size-5 text-[var(--accent)]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.nav.search}
                className="w-full bg-transparent text-sm font-medium text-[var(--fg)] placeholder:text-[var(--muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label={t.nav.close}
                className="grid size-8 place-items-center rounded-full border border-[var(--border)] text-[var(--muted)] hover:text-[var(--fg)]"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-4">
              {loading ? (
                <div className="py-10 text-center text-xs text-[var(--muted)]">
                  ...
                </div>
              ) : results.length === 0 ? (
                <div className="py-10 text-center text-xs text-[var(--muted)]">
                  {t.shop.emptyTitle}
                </div>
              ) : (
                <div className="space-y-2">
                  {results.map((p) => (
                    <Link
                      key={p.id}
                      href={`/product/${p.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center gap-4 rounded-2xl border border-transparent p-2.5 transition hover:border-[var(--border)] hover:bg-[var(--surface-2)]"
                    >
                      <img
                        src={p.imagePrimary}
                        alt={pick(p.nameFa, p.nameEn, p.nameAr)}
                        className="size-14 rounded-xl bg-[#0d141b] object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="truncate text-sm font-bold text-[var(--fg)]">
                          {pick(p.nameFa, p.nameEn, p.nameAr)}
                        </div>
                        <div className="mt-1 flex items-center gap-2 text-[11px] text-[var(--muted)]">
                          <span className="font-mono text-[var(--accent)]">
                            {p.brandName}
                          </span>
                          <span>·</span>
                          <span className="font-mono inline-flex items-center gap-1">
                            <Radio className="size-3" />
                            {p.freqBand}
                          </span>
                        </div>
                      </div>
                      <div className="text-end shrink-0">
                        <div className="text-xs font-black text-[var(--fg)]">
                          {fmtPrice(p.price)}
                        </div>
                        <ArrowRight className="ms-auto mt-1 size-3.5 text-[var(--muted)] rtl:rotate-180" />
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
