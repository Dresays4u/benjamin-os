"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useOS } from "@/components/os/window-manager";

const BOOT_KEY = "benjamin-os:booted";

/** Boot progress → brief login pane → desktop. Skipped entirely on return visits. */
export function Boot() {
  const { state, booted, open } = useOS();
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<"boot" | "login" | "done">("boot");

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(BOOT_KEY) === "1";
    } catch {}
    if (seen || reduced) {
      setPhase("done");
      booted();
      open("home", "Welcome");
      return;
    }
    const t1 = setTimeout(() => setPhase("login"), 1600);
    const t2 = setTimeout(() => {
      setPhase("done");
      booted();
      try {
        sessionStorage.setItem(BOOT_KEY, "1");
      } catch {}
      open("home", "Welcome");
    }, 3000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // startup chime via WebAudio (only if user enabled sound previously in-session)
  useEffect(() => {
    if (phase !== "done" || !state.sound) return;
    try {
      const ctx = new AudioContext();
      const now = ctx.currentTime;
      [523.25, 659.25, 783.99].forEach((f, i) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.frequency.value = f;
        o.type = "sine";
        g.gain.setValueAtTime(0, now + i * 0.12);
        g.gain.linearRampToValueAtTime(0.06, now + i * 0.12 + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.12 + 0.7);
        o.connect(g).connect(ctx.destination);
        o.start(now + i * 0.12);
        o.stop(now + i * 0.12 + 0.75);
      });
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          exit={{ opacity: 0, transition: { duration: 0.5 } }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#090909]"
          aria-label="BenjaminOS is starting"
        >
          {phase === "boot" ? (
            <div className="flex flex-col items-center gap-8">
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-lg font-medium tracking-wide text-white"
              >
                Benjamin<span className="text-[#0078D4]">OS</span>
              </motion.p>
              <div className="h-1 w-48 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
                  className="h-full w-1/3 rounded-full bg-gradient-to-r from-[#0078D4] to-[#8B5CF6]"
                />
              </div>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-4 text-center"
            >
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#0078D4] to-[#8B5CF6] text-2xl font-semibold text-white">
                BS
              </div>
              <p className="text-white">Benjamin Andre Sackey</p>
              <p className="text-sm text-white/50">Signing in…</p>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
