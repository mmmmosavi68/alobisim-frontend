"use client";

import { lazy, Suspense, useRef, type ReactNode } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  BatteryCharging,
  ChevronDown,
  Lock,
  Radio,
  ShieldCheck,
} from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import { useReady } from "@/context/ReadyContext";
import { usePrefersReducedMotion } from "@/hooks/useMedia";
import { EASE } from "@/lib/motion";
import SplitWords from "@/components/ui/SplitWords";
import MagneticButton from "@/components/ui/MagneticButton";
import GlassCard from "@/components/ui/GlassCard";
import Blobs from "@/components/ui/Blobs";

const HeroCanvas = lazy(() => import("./HeroCanvas"));

interface FloatProps {
  depth: number;
  mx: MotionValue<number>;
  my: MotionValue<number>;
  scroll: MotionValue<number>;
  className: string;
  delay: number;
  ready: boolean;
  floatClass: string;
  children: ReactNode;
}

function FloatLayer({
  depth,
  mx,
  my,
  scroll,
  className,
  delay,
  ready,
  floatClass,
  children,
}: FloatProps) {
  const x = useTransform(mx, [-0.5, 0.5], [-depth, depth]);
  const y = useTransform(my, [-0.5, 0.5], [-depth, depth]);
  const sy = useTransform(scroll, [0, 1], [0, -depth * 3.5]);

  return (
    <motion.div style={{ x, y }} className={`absolute ${className}`}>
      <motion.div style={{ y: sy }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 40 }}
          animate={ready ? { opacity: 1, scale: 1, y: 0 } : {}}
          transition={{ duration: 1, delay, ease: EASE }}
        >
          <div className={floatClass}>{children}</div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const { t, pick } = useLang();
  const ready = useReady();
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLElement>(null);

  const mxRaw = useMotionValue(0);
  const myRaw = useMotionValue(0);
  const mx = useSpring(mxRaw, { stiffness: 65, damping: 18 });
  const my = useSpring(myRaw, { stiffness: 65, damping: 18 });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 100]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  const onMove = (e: React.PointerEvent) => {
    if (reduced || e.pointerType === "touch") return;
    mxRaw.set(e.clientX / window.innerWidth - 0.5);
    myRaw.set(e.clientY / window.innerHeight - 0.5);
  };

  const cardIcons = [Lock, ShieldCheck, BatteryCharging];

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 28 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.9, delay, ease: EASE },
  });

  return (
    <section
      ref={ref}
      onPointerMove={onMove}
      className="relative flex min-h-[100svh] items-center overflow-hidden px-5 pb-20 pt-28 md:px-8 md:pt-36"
    >
      {/* Depth Layers */}
      <Blobs variant="a" />
      <div aria-hidden className="topo-grid absolute inset-0" />
      {!reduced && (
        <Suspense fallback={null}>
          <HeroCanvas />
        </Suspense>
      )}

      {/* Angled RF Spectrum Ribbons */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -start-1/4 top-[18%] h-20 w-[150%] -rotate-[22deg] opacity-[0.12] rtl:rotate-[22deg]">
          <div
            className="absolute inset-y-0 left-0 w-[200%]"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #f59e0b, #fb923c, #10b981, #f59e0b)",
              backgroundSize: "50% 100%",
              animation: "ribbon-slide 32s linear infinite",
              ["--dir" as string]: -1,
            }}
          />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--bg)] to-transparent" />
      </div>

      {/* Main Content Grid */}
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-12">
        {/* Editorial Copy & Actions */}
        <motion.div
          style={{ y: textY, opacity: fade }}
          className="lg:col-span-7"
        >
          <motion.div {...fadeUp(0.08)}>
            <span className="glass mb-7 inline-flex items-center gap-3 rounded-full px-4 py-2 text-[11px] font-bold tracking-wider text-[var(--accent)] sm:text-xs">
              <span className="relative flex size-2">
                <span className="anim-ping absolute inline-flex size-full rounded-full bg-[var(--accent-2)]" />
                <span className="relative inline-flex size-2 rounded-full bg-[var(--accent-2)]" />
              </span>
              <span className="font-mono">{t.hero.badge}</span>
            </span>
          </motion.div>

          <h1 className="display text-[clamp(2.35rem,6.2vw,5.4rem)] font-black text-[var(--fg)]">
            <SplitWords text={t.hero.title} start={ready} delay={0.18} />
          </h1>

          <motion.p
            {...fadeUp(0.65)}
            className="mt-7 max-w-xl text-sm leading-8 text-[var(--muted)] sm:text-base md:text-lg"
          >
            {t.hero.sub}
          </motion.p>

          <motion.div
            {...fadeUp(0.82)}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton href="/shop" size="lg">
              {t.hero.cta1}
            </MagneticButton>
            <MagneticButton
              href="/contact"
              size="lg"
              variant="ghost"
              arrow={false}
            >
              {t.hero.cta2}
            </MagneticButton>
          </motion.div>

          <motion.dl
            {...fadeUp(1.0)}
            className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-[var(--border)] pt-7"
          >
            {t.hero.mini.map((m) => (
              <div key={m.l}>
                <dt className="sr-only">{m.l}</dt>
                <dd>
                  <span className="text-gradient font-latin block text-2xl font-black sm:text-3xl">
                    {m.v}
                  </span>
                  <span className="mt-1 block text-[11px] font-medium text-[var(--muted)] sm:text-xs">
                    {m.l}
                  </span>
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Desktop 3-Depth Hardware Stage */}
        <div className="relative hidden h-[560px] lg:col-span-5 lg:block">
          {/* Central Layered Hardware Turntable */}
          <FloatLayer
            depth={16}
            mx={mx}
            my={my}
            scroll={scrollYProgress}
            ready={ready}
            delay={0.45}
            floatClass=""
            className="inset-0 grid place-items-center"
          >
            <div className="relative flex size-[360px] items-center justify-center">
              <div
                aria-hidden
                className="absolute inset-0 -m-10 rounded-full bg-[radial-gradient(closest-side,rgba(245,158,11,0.24),transparent)]"
              />
              <div
                aria-hidden
                className="anim-spin absolute inset-0 rounded-full border border-dashed border-[var(--accent)]/35"
              />
              <div
                aria-hidden
                className="anim-spin-rev absolute inset-7 rounded-full border border-[var(--accent-2)]/30"
              />

              <Link
                href="/product/motorola-dp1400-dmr"
                data-cursor
                className="group relative z-10 block size-64 overflow-hidden rounded-[2.5rem] border border-white/15 bg-[#0d141b] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.85)] transition-transform duration-700 ease-[var(--ease-expo)] hover:scale-[1.04]"
              >
                <img
                  src="/images/products/handheld-dmr.png"
                  alt="Motorola DP1400 DMR Flagship"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-4 text-start">
                  <div className="font-mono flex items-center gap-1.5 text-[10px] font-bold text-amber-400">
                    <Radio className="size-3" />
                    MOTOROLA DP1400 · DMR
                  </div>
                  <div className="mt-0.5 text-xs font-extrabold text-white">
                    {pick("مشاهده پرچمدار دیجیتال", "Inspect Flagship DMR", "معاينة الجهاز الرائد")}
                  </div>
                </div>
              </Link>
            </div>
          </FloatLayer>

          {/* 3 Parallax Telemetry Glass Cards */}
          {t.hero.cards.map((c, i) => {
            const Icon = cardIcons[i];
            const pos = [
              "start-0 top-3 w-64",
              "end-0 top-[36%] w-68",
              "start-[8%] bottom-2 w-64",
            ][i];
            return (
              <FloatLayer
                key={c.title}
                depth={[30, 56, 40][i]}
                mx={mx}
                my={my}
                scroll={scrollYProgress}
                ready={ready}
                delay={0.75 + i * 0.14}
                className={pos}
                floatClass={i === 1 ? "anim-float-slow" : "anim-float"}
              >
                <GlassCard tilt={8} className="group p-4" data-cursor>
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[var(--accent)] to-[var(--accent-2)] text-[var(--accent-fg)] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                      <Icon className="size-4.5" />
                    </span>
                    <div>
                      <div className="text-sm font-extrabold text-[var(--fg)] leading-tight">
                        {c.title}
                      </div>
                      <div className="mt-0.5 text-[11px] text-[var(--muted)]">
                        {c.text}
                      </div>
                    </div>
                  </div>
                  <div className="mt-3.5 flex items-center justify-between">
                    <span className="font-mono rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-0.5 text-[10px] font-bold text-[var(--accent)]">
                      {c.tag}
                    </span>
                    <span className="flex items-end gap-1 h-4">
                      {[0, 1, 2, 3].map((b) => (
                        <i
                          key={b}
                          className="anim-rise block h-4 w-1 rounded-full bg-[var(--accent-2)]"
                          style={{ animationDelay: `${b * 0.22 + i * 0.3}s` }}
                        />
                      ))}
                    </span>
                  </div>
                </GlassCard>
              </FloatLayer>
            );
          })}
        </div>

        {/* Deliberate Mobile Art Direction Card */}
        <motion.div {...fadeUp(0.95)} className="lg:hidden">
          <Link
            href="/product/motorola-dp1400-dmr"
            className="glass flex items-center gap-4 rounded-3xl p-3.5"
          >
            <img
              src="/images/products/handheld-dmr.png"
              alt="Motorola DP1400"
              className="size-20 shrink-0 rounded-2xl bg-[#0d141b] object-cover"
            />
            <div className="flex-1 min-w-0">
              <div className="font-mono text-[10px] font-bold text-[var(--accent)]">
                FLAGSHIP · UHF 403–470 MHz
              </div>
              <div className="mt-1 truncate text-sm font-black text-[var(--fg)]">
                Motorola DP1400 DMR
              </div>
              <div className="mt-1 text-xs text-[var(--muted)]">
                {t.hero.cards[0].text}
              </div>
            </div>
          </Link>
        </motion.div>
      </div>

      {/* Scroll Hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 1.5, duration: 0.9 }}
        className="absolute inset-x-0 bottom-5 hidden justify-center md:flex"
        aria-hidden
      >
        <div className="flex flex-col items-center gap-1.5 text-[11px] font-medium text-[var(--muted)]">
          <span>{t.hero.scroll}</span>
          <ChevronDown className="anim-float size-4 text-[var(--accent)]" />
        </div>
      </motion.div>
    </section>
  );
}
