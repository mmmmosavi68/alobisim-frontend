"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/context/ThemeContext";

interface NodePt {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  c: string;
  isBeacon: boolean;
  phase: number;
}

const DARK_COLORS = ["245,158,11", "16,185,129", "251,146,60", "56,189,248"];
const LIGHT_COLORS = ["217,119,6", "5,150,105", "234,88,12", "2,132,199"];

/**
 * Interactive RF Signal & Repeater Propagation Canvas.
 * Draws drifting frequency nodes, pulsing concentric carrier rings on beacons,
 * and cursor-reactive link filaments. Pauses off-screen and on hidden tabs.
 */
export default function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const host = canvas.parentElement as HTMLElement;
    const mobile = window.innerWidth < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2);
    const LINK = mobile ? 105 : 155;
    const MOUSE_R = 195;

    let w = 0;
    let h = 0;
    let raf = 0;
    let running = false;
    let inView = true;
    let pts: NodePt[] = [];
    const mouse = { x: -9999, y: -9999 };
    let tick = 0;

    const build = () => {
      const palette = themeRef.current === "dark" ? DARK_COLORS : LIGHT_COLORS;
      const n = Math.round(
        Math.min(mobile ? 34 : 86, (w * h) / (mobile ? 18000 : 15000))
      );
      pts = Array.from({ length: n }, (_, idx) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.36,
        vy: (Math.random() - 0.5) * 0.36,
        r: Math.random() * 1.8 + 0.9,
        c: palette[idx % palette.length],
        isBeacon: idx % 14 === 0,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      const r = host.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    };

    const frame = () => {
      raf = requestAnimationFrame(frame);
      tick += 0.015;
      ctx.clearRect(0, 0, w, h);

      const isDark = themeRef.current === "dark";

      // Subtle cursor RF illumination
      if (mouse.x > -999) {
        const g = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          230
        );
        g.addColorStop(0, isDark ? "rgba(245,158,11,0.12)" : "rgba(217,119,6,0.09)");
        g.addColorStop(1, "rgba(245,158,11,0)");
        ctx.fillStyle = g;
        ctx.fillRect(mouse.x - 230, mouse.y - 230, 460, 460);
      }

      for (const p of pts) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < MOUSE_R * MOUSE_R && d2 > 1) {
          const d = Math.sqrt(d2);
          const f = ((MOUSE_R - d) / MOUSE_R) * 1.4;
          p.x += (dx / d) * f;
          p.y += (dy / d) * f;
        }
      }

      // Draw RF links
      ctx.lineWidth = 1;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK * LINK) {
            const alpha = (1 - Math.sqrt(d2) / LINK) * (isDark ? 0.34 : 0.24);
            ctx.strokeStyle = `rgba(${a.c},${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        const mx = a.x - mouse.x;
        const my = a.y - mouse.y;
        const md = Math.sqrt(mx * mx + my * my);
        if (md < MOUSE_R + 30) {
          const alpha = (1 - md / (MOUSE_R + 30)) * (isDark ? 0.55 : 0.4);
          ctx.strokeStyle = `rgba(245,158,11,${alpha})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }

      // Draw nodes + concentric carrier waves on beacons
      for (const p of pts) {
        if (p.isBeacon) {
          const wave = ((tick + p.phase) % 2.4) / 2.4;
          const rad = 6 + wave * 38;
          ctx.strokeStyle = `rgba(${p.c},${(1 - wave) * (isDark ? 0.38 : 0.28)})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.fillStyle = `rgba(${p.c},${isDark ? 0.9 : 0.78})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const start = () => {
      if (running || !inView || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    const onVis = () => (document.hidden ? stop() : start());

    resize();
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) start();
      else stop();
    });
    io.observe(canvas);

    const ro = new ResizeObserver(resize);
    ro.observe(host);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVis);
    start();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
