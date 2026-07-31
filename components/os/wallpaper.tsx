"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

/** Modern Bliss: rolling gradient hills + drifting orbs + mouse-reactive light. Pure CSS/SVG. */
export function Wallpaper() {
  const lightRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = lightRef.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y;
    const onMove = (e: PointerEvent) => { tx = e.clientX; ty = e.clientY; };
    const loop = () => {
      x += (tx - x) * 0.06;
      y += (ty - y) * 0.06;
      el.style.transform = `translate3d(${x - 350}px, ${y - 350}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => { removeEventListener("pointermove", onMove); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden">
      {/* base gradient sky */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_-10%,rgba(0,120,212,0.22),transparent_60%),radial-gradient(90%_70%_at_85%_100%,rgba(139,92,246,0.16),transparent_55%)]" />

      {/* rolling hills (a nod to Bliss) */}
      <svg
        className="absolute inset-x-0 bottom-0 h-[46vh] w-full opacity-70"
        viewBox="0 0 1440 500"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="hill1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0078D4" stopOpacity="0.30" />
            <stop offset="1" stopColor="#0078D4" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id="hill2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8B5CF6" stopOpacity="0.22" />
            <stop offset="1" stopColor="#8B5CF6" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <path d="M0,220 C280,90 520,320 820,200 C1080,100 1260,220 1440,150 L1440,500 L0,500 Z" fill="url(#hill1)" />
        <path d="M0,340 C300,240 620,420 940,320 C1180,250 1330,340 1440,300 L1440,500 L0,500 Z" fill="url(#hill2)" />
      </svg>

      {/* drifting orbs */}
      <motion.div
        className="absolute left-[12%] top-[16%] h-72 w-72 rounded-full blur-[110px]"
        style={{ background: "rgba(0,120,212,0.25)" }}
        animate={reduced ? undefined : { x: [0, 50, -20, 0], y: [0, 30, 50, 0] }}
        transition={{ duration: 34, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[8%] top-[30%] h-64 w-64 rounded-full blur-[110px]"
        style={{ background: "rgba(139,92,246,0.2)" }}
        animate={reduced ? undefined : { x: [0, -40, 20, 0], y: [0, -30, 20, 0] }}
        transition={{ duration: 40, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* mouse-reactive light */}
      <div
        ref={lightRef}
        className="absolute left-0 top-0 h-[700px] w-[700px] rounded-full opacity-[0.1] blur-[130px] will-change-transform"
        style={{ background: "radial-gradient(circle, #0078D4 0%, #8B5CF6 50%, transparent 72%)" }}
      />
    </div>
  );
}
