"use client";

import { useEffect, useState } from "react";
import Link from "@/lib/router";
import { usePathname } from "@/lib/router";
import { AnimatePresence, motion } from "framer-motion";
import {
  Heart,
  Moon,
  Search,
  ShoppingBag,
  Sun,
  User,
} from "lucide-react";
import LogoMark from "@/components/ui/LogoMark";
import { useLang, type Lang } from "@/i18n/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { useStore } from "@/context/StoreContext";
import { EASE, EASE_IO } from "@/lib/motion";
import { getLenis } from "./SmoothScroll";

const LANG_OPTIONS: { id: Lang; label: string }[] = [
  { id: "fa", label: "FA" },
  { id: "en", label: "EN" },
  { id: "ar", label: "AR" },
];

export default function Navbar() {
  const { t, lang, setLang } = useLang();
  const { theme, toggleTheme } = useTheme();
  const { cartCount, wishlist, setCartOpen, setSearchOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/shop", label: t.nav.shop },
    { href: "/brand/motorola", label: t.nav.brands, matchPrefix: "/brand" },
    { href: "/blog", label: t.nav.blog, matchPrefix: "/blog" },
    { href: "/about", label: t.nav.about },
    { href: "/contact", label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (open) {
      getLenis()?.stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      getLenis()?.start();
      document.documentElement.style.overflow = "";
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string, matchPrefix?: string) => {
    if (href === "/") return pathname === "/";
    if (matchPrefix) return pathname.startsWith(matchPrefix);
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 md:px-6">
      <div
        className={`${pathname === "/" && !scrolled && !open ? "on-media" : ""} relative z-[2] mx-auto flex items-center justify-between gap-3 rounded-full px-4 transition-all duration-700 ease-[var(--ease-expo)] md:px-6 ${
          scrolled && !open
            ? "mt-2.5 max-w-6xl border border-[var(--border-strong)] bg-[var(--nav-scrolled-bg)] py-2 shadow-[0_18px_50px_-18px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
            : "mt-3.5 max-w-7xl border border-transparent bg-transparent py-3 md:mt-5"
        }`}
      >
        {/* Brand Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 shrink-0"
          aria-label={t.brand.full}
        >
          <LogoMark
            size={scrolled ? 32 : 38}
            className="transition-transform duration-500 ease-[var(--ease-expo)] group-hover:-rotate-6 group-hover:scale-105"
          />
          <span className="flex flex-col leading-tight">
            <span className="text-base font-black tracking-tight text-[var(--fg)] sm:text-lg">
              {t.brand.name}
            </span>
            <span
              className={`font-latin text-[9px] font-bold uppercase tracking-[0.24em] text-[var(--accent)] transition-all ${
                scrolled ? "hidden" : "hidden sm:block"
              }`}
            >
              {t.brand.latin} · RF ATELIER
            </span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
          {links.map((l) => {
            const active = isActive(l.href, l.matchPrefix);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`group relative rounded-full px-3.5 py-2 text-xs font-bold transition-colors xl:text-sm ${
                  active ? "text-[var(--fg)]" : "text-[var(--muted)] hover:text-[var(--fg)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="alo-nav-pill"
                    className="absolute inset-0 rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{l.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Search Trigger */}
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label={t.nav.searchShort}
            className="glass grid size-9 place-items-center rounded-full text-[var(--fg)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] sm:size-10"
          >
            <Search className="size-4" />
          </button>

          {/* Theme Switcher */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? t.nav.themeLight : t.nav.themeDark}
            className="glass grid size-9 place-items-center rounded-full text-[var(--fg)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] sm:size-10"
          >
            {theme === "dark" ? (
              <Sun className="size-4 text-amber-400" />
            ) : (
              <Moon className="size-4 text-slate-700" />
            )}
          </button>

          {/* Language Switcher (Desktop) */}
          <div
            role="group"
            aria-label="Language"
            className="glass hidden items-center rounded-full p-1 sm:flex"
          >
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLang(opt.id)}
                className={`relative rounded-full px-2.5 py-1 font-latin text-[11px] font-extrabold transition ${
                  lang === opt.id
                    ? "bg-[var(--accent)] text-[var(--accent-fg)]"
                    : "text-[var(--muted)] hover:text-[var(--fg)]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Account / Wishlist */}
          <Link
            href="/account"
            aria-label={t.nav.account}
            className="glass relative hidden size-10 place-items-center rounded-full text-[var(--fg)] transition hover:border-[var(--accent)] sm:grid"
          >
            <User className="size-4" />
            {wishlist.length > 0 && (
              <span className="absolute -end-0.5 -top-0.5 grid size-4 place-items-center rounded-full bg-rose-500 text-[9px] font-bold text-white">
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* Cart Button */}
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={t.nav.cart}
            className="relative inline-flex h-9 items-center gap-1.5 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] px-3.5 text-xs font-extrabold text-[var(--accent-fg)] shadow-md transition hover:opacity-95 sm:h-10 sm:px-4"
          >
            <ShoppingBag className="size-4" />
            <span className="font-mono">{cartCount}</span>
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? t.nav.close : t.nav.menu}
            className="glass relative z-[3] flex size-9 items-center justify-center rounded-full lg:hidden sm:size-10"
          >
            <span className="relative block h-3.5 w-4">
              <span
                className={`absolute inset-x-0 h-0.5 rounded bg-[var(--fg)] transition-all duration-500 ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute inset-x-0 top-1.5 h-0.5 rounded bg-[var(--fg)] transition-all duration-300 ${
                  open ? "scale-x-0 opacity-0" : ""
                }`}
              />
              <span
                className={`absolute inset-x-0 h-0.5 rounded bg-[var(--fg)] transition-all duration-500 ${
                  open ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Fullscreen Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ clipPath: "circle(0% at 90% 6%)" }}
            animate={{ clipPath: "circle(150% at 90% 6%)" }}
            exit={{ clipPath: "circle(0% at 90% 6%)" }}
            transition={{ duration: 0.75, ease: EASE_IO }}
            className="fixed inset-0 z-[1] flex flex-col justify-between overflow-y-auto bg-[var(--bg)]/95 px-7 pb-10 pt-24 backdrop-blur-2xl lg:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {links.map((l, i) => {
                const active = isActive(l.href, l.matchPrefix);
                return (
                  <motion.div
                    key={l.href}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.16 + i * 0.06, duration: 0.6, ease: EASE }}
                  >
                    <Link
                      href={l.href}
                      className={`flex items-baseline gap-4 border-b border-[var(--border)] py-3.5 text-2xl font-black sm:text-3xl ${
                        active ? "text-gradient" : "text-[var(--fg)]"
                      }`}
                    >
                      <span className="font-mono text-xs text-[var(--muted)]">
                        0{i + 1}
                      </span>
                      {l.label}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6">
              <div className="flex items-center gap-2">
                {LANG_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setLang(opt.id)}
                    className={`rounded-full px-3.5 py-1.5 font-latin text-xs font-extrabold ${
                      lang === opt.id
                        ? "bg-[var(--accent)] text-[var(--accent-fg)]"
                        : "glass text-[var(--fg)]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href="/account"
                  className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-[var(--fg)]"
                >
                  <Heart className="size-3.5 text-rose-400" />
                  {t.nav.account}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
