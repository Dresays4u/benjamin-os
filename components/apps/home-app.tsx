"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, FileText, Mail } from "lucide-react";
import { useOS } from "@/components/os/window-manager";

const roles = ["Project Manager.", "Full Stack Developer.", "Digital Strategist."];

function TypedRoles() {
  const reduced = useReducedMotion();
  const [text, setText] = useState(reduced ? roles[0] : "");
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const full = roles[i % roles.length];
    let pos = 0;
    let deleting = false;
    const id = setInterval(() => {
      if (!deleting) {
        pos++;
        setText(full.slice(0, pos));
        if (pos === full.length) {
          deleting = true;
          pos += 14; // pause
        }
      } else {
        pos--;
        if (pos <= full.length) setText(full.slice(0, Math.max(0, pos)));
        if (pos === 0) {
          clearInterval(id);
          setI((v) => v + 1);
        }
      }
    }, 55);
    return () => clearInterval(id);
  }, [i, reduced]);

  return (
    <p className="caret text-2xl font-medium text-[var(--accent)] md:text-3xl" aria-label={roles.join(" ")}>
      <span aria-hidden>{text}</span>
    </p>
  );
}

export function HomeApp() {
  const { open } = useOS();
  return (
    <div className="flex h-full flex-col justify-center gap-8 p-8 md:p-12">
      <div>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm t-muted"
        >
          Hello,
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="mt-2 text-4xl font-semibold tracking-tight md:text-5xl"
        >
          I&apos;m Andre.
        </motion.h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="mt-4"
        >
          <TypedRoles />
        </motion.div>
      </div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="max-w-md leading-relaxed t-muted"
      >
        I build digital products that solve business problems — combining project management,
        engineering, design and marketing into one loop. Every section of this portfolio is an
        application. Open a few.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
        className="flex flex-wrap gap-3"
      >
        <button
          type="button"
          onClick={() => open("projects", "Projects")}
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-medium text-white transition-transform hover:scale-[1.03]"
        >
          Open Projects <ArrowRight size={15} aria-hidden />
        </button>
        <button
          type="button"
          onClick={() => open("resume", "Resume — Andre")}
          className="aero inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm transition-colors hover:bg-white/12"
        >
          <FileText size={15} aria-hidden /> View Resume
        </button>
        <button
          type="button"
          onClick={() => open("contact", "Contact")}
          className="aero inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm transition-colors hover:bg-white/12"
        >
          <Mail size={15} aria-hidden /> Contact
        </button>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="font-mono text-[11px] t-faint"
      >
        Tip: press <kbd className="rounded border border-[var(--border)] px-1">Ctrl</kbd>+
        <kbd className="rounded border border-[var(--border)] px-1">K</kbd> to search everything, or
        right-click the desktop.
      </motion.p>
    </div>
  );
}
