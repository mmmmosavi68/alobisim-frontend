import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import { useReady } from "@/context/ReadyContext";
import { usePrefersReducedMotion } from "@/hooks/useMedia";
import { EASE } from "@/lib/motion";
import Link from "@/lib/router";
import { HERO_SLIDES } from "@/data/heroSlides";
import { getProduct } from "@/data/store";
import SplitWords from "@/components/ui/SplitWords";
import MagneticButton from "@/components/ui/MagneticButton";

/** مدت نمایش هر اسلاید (میلی‌ثانیه) */
const SLIDE_MS = 6500;
const COUNT = HERO_SLIDES.length;

export default function Hero() {
  const { t, lang, dir, fmtPrice } = useLang();
  const ready = useReady();
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const swipeStart = useRef<number | null>(null);

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [holding, setHolding] = useState(false);

  const rtl = dir === "rtl";
  const slide = HERO_SLIDES[index];
  const product = getProduct(slide.productSlug);
  const autoplay = !reduced && !paused;
  const running = autoplay && ready && inView && !holding;

  const go = useCallback((i: number) => setIndex((i + COUNT) % COUNT), []);
  const next = useCallback(() => setIndex((i) => (i + 1) % COUNT), []);
  const prev = useCallback(() => setIndex((i) => (i - 1 + COUNT) % COUNT), []);

  // پیش‌بارگذاری تصاویر تا بین اسلایدها پرش دیده نشود
  useEffect(() => {
    HERO_SLIDES.forEach((s) => {
      new Image().src = s.image;
    });
  }, []);

  const holdProps = {
    onPointerEnter: (e: React.PointerEvent) => e.pointerType === "mouse" && setHolding(true),
    onPointerLeave: () => setHolding(false),
    onFocus: () => setHolding(true),
    onBlur: () => setHolding(false),
  };

  const arrowCls =
    "glass grid size-10 place-items-center rounded-full text-[var(--fg)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]";

  return (
    <section
      ref={ref}
      aria-roledescription="carousel"
      aria-label={t.brand.full}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") (rtl ? prev : next)();
        if (e.key === "ArrowLeft") (rtl ? next : prev)();
      }}
      onPointerDown={(e) => {
        swipeStart.current = (e.target as HTMLElement).closest("a,button") ? null : e.clientX;
      }}
      onPointerUp={(e) => {
        if (swipeStart.current === null) return;
        const dx = e.clientX - swipeStart.current;
        swipeStart.current = null;
        if (Math.abs(dx) < 50) return;
        // در چیدمان راست‌به‌چپ، کشیدن به راست یعنی اسلاید بعدی
        if (dx > 0 === rtl) next();
        else prev();
      }}
      onPointerCancel={() => (swipeStart.current = null)}
      className="on-media relative flex min-h-[100svh] touch-pan-y flex-col overflow-hidden bg-[#070b0e] text-[var(--fg)]"
    >
      {/* تصاویر پس‌زمینه */}
      <AnimatePresence initial={false}>
        <motion.div
          key={slide.id}
          aria-hidden
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: EASE }}
        >
          <motion.div
            className="absolute inset-0"
            initial={{ scale: reduced ? 1 : 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: SLIDE_MS / 1000 + 1, ease: "easeOut" }}
          >
            <img
              src={slide.image}
              alt=""
              draggable={false}
              className="size-full object-cover ltr:-scale-x-100"
              style={{ objectPosition: `${slide.focus} center` }}
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* لایه‌های تیره برای خوانایی متن */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-[#070b0e] via-[#070b0e]/70 to-[#070b0e]/20 lg:bg-gradient-to-r lg:from-transparent lg:via-[#070b0e]/45 lg:to-[#070b0e]/90 lg:ltr:bg-gradient-to-l"
      />
      <div aria-hidden className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#070b0e]/80 to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#070b0e] to-transparent" />

      {/* متن اسلاید */}
      <div className="relative mx-auto flex w-full max-w-7xl flex-1 items-end px-5 pb-8 pt-28 md:px-8 lg:items-center">
        {/* در RTL ستون ابتدایی سمت راست است و سوژه تصویر سمت چپ دیده می‌شود */}
        <div
          key={`${slide.id}-${lang}`}
          role="group"
          aria-roledescription="slide"
          aria-label={`${index + 1} / ${COUNT}`}
          className="w-full max-w-2xl"
          {...holdProps}
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: EASE }}
            className="glass mb-5 inline-flex items-center gap-3 rounded-full px-4 py-2 text-[10px] font-bold sm:tracking-wider text-[var(--accent)] sm:text-xs"
          >
            <span className="relative flex size-2">
              <span className="anim-ping absolute inline-flex size-full rounded-full bg-[var(--accent-2)]" />
              <span className="relative inline-flex size-2 rounded-full bg-[var(--accent-2)]" />
            </span>
            <span className="font-mono">{slide.badge[lang]}</span>
          </motion.span>

          <h1 className="display text-[clamp(2.1rem,min(5.4vw,8.4vh),4.6rem)] font-black">
            <SplitWords text={slide.title[lang]} start={ready} delay={0.15} />
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.45, ease: EASE }}
          >
            <p className="mt-5 max-w-xl text-sm leading-8 text-[var(--muted)] sm:text-base md:text-lg">
              {slide.text[lang]}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4">
              <MagneticButton href={slide.href} size="md">
                {slide.cta[lang]}
              </MagneticButton>
              <div className="max-sm:hidden">
                <MagneticButton href="/contact" size="md" variant="ghost" arrow={false}>
                  {t.hero.cta2}
                </MagneticButton>
              </div>
            </div>

            {product && (
              <Link
                href={`/product/${product.slug}`}
                className="glass group mt-7 flex w-full max-w-sm items-center gap-3 rounded-2xl p-2.5 backdrop-blur-md transition hover:border-[var(--accent)]"
              >
                <img
                  src={product.imagePrimary}
                  alt=""
                  className="size-16 shrink-0 rounded-xl object-cover"
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-extrabold sm:text-sm">
                    {lang === "en" ? product.nameEn : lang === "ar" ? product.nameAr : product.nameFa}
                  </span>
                  <span className="mt-1 block text-xs font-bold text-[var(--accent)]">
                    {fmtPrice(product.price)}
                  </span>
                </span>
                <ArrowUpRight className="me-1 size-5 shrink-0 text-[var(--muted)] transition group-hover:text-[var(--accent)] rtl:-scale-x-100" />
              </Link>
            )}
          </motion.div>
        </div>
      </div>

      {/* کنترل‌های اسلایدر */}
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-7 md:px-8">
        <div className="flex items-end gap-4">
          <div className="flex flex-1 gap-2 sm:gap-4">
            {HERO_SLIDES.map((s, i) => {
              const active = i === index;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={s.tab[lang]}
                  aria-current={active}
                  className="group flex-1 py-2 text-start"
                >
                  <span className="block h-1 overflow-hidden rounded-full bg-white/20">
                    {active && (
                      <span
                        // انیمیشن نوار پیشرفت خودش اسلاید بعدی را صدا می‌زند
                        key={`${index}-${autoplay}`}
                        onAnimationEnd={autoplay ? next : undefined}
                        className="block h-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] ltr:origin-left rtl:origin-right"
                        style={
                          autoplay
                            ? {
                                animation: `slide-progress ${SLIDE_MS}ms linear forwards`,
                                animationPlayState: running ? "running" : "paused",
                              }
                            : undefined
                        }
                      />
                    )}
                  </span>
                  <span
                    className={`mt-2 hidden text-xs font-bold transition sm:block ${
                      active ? "text-[var(--fg)]" : "text-[var(--muted)] group-hover:text-[var(--fg)]"
                    }`}
                  >
                    {s.tab[lang]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-2" dir={dir}>
            <button type="button" onClick={prev} aria-label="Previous slide" className={arrowCls}>
              {rtl ? <ChevronRight className="size-5" /> : <ChevronLeft className="size-5" />}
            </button>
            {!reduced && (
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Play slideshow" : "Pause slideshow"}
                className={`${arrowCls} max-sm:hidden`}
              >
                {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
              </button>
            )}
            <button type="button" onClick={next} aria-label="Next slide" className={arrowCls}>
              {rtl ? <ChevronLeft className="size-5" /> : <ChevronRight className="size-5" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
