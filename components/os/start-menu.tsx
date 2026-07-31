"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Download, Volume2, VolumeX, ArrowRight, FolderOpen } from "lucide-react";
import { useOS, type AppId } from "@/components/os/window-manager";
import { apps } from "@/components/os/apps";
import { projects } from "@/lib/projects";

type Item = {
  id: string;
  label: string;
  hint: string;
  group: "Apps" | "Projects" | "Actions";
  run: () => void;
  icon?: React.ReactNode;
};

/** Start menu as a modern command palette. Ctrl+K opens, ESC closes, arrows navigate, Enter runs. */
export function StartMenu() {
  const { state, setStart, open, setSound } = useOS();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items: Item[] = useMemo(() => {
    const appItems: Item[] = apps.map((a) => ({
      id: `app-${a.id}`,
      label: a.title,
      hint: a.hint,
      group: "Apps",
      icon: <a.icon size={15} aria-hidden />,
      run: () => open(a.id as AppId, a.title),
    }));
    const projectItems: Item[] = projects.map((p) => ({
      id: `project-${p.slug}`,
      label: p.title,
      hint: p.tagline,
      group: "Projects",
      icon: <FolderOpen size={15} aria-hidden />,
      run: () => open("case-study", p.title, p.slug),
    }));
    const actions: Item[] = [
      {
        id: "resume-dl",
        label: "Download resume",
        hint: "PDF, one page",
        group: "Actions",
        icon: <Download size={15} aria-hidden />,
        run: () => open("resume", "Resume — Benjamin Andre Sackey"),
      },
      {
        id: "sound",
        label: state.sound ? "Disable startup sound" : "Enable startup sound",
        hint: "Plays a short chime on boot",
        group: "Actions",
        icon: state.sound ? <VolumeX size={15} aria-hidden /> : <Volume2 size={15} aria-hidden />,
        run: () => setSound(!state.sound),
      },
    ];
    return [...appItems, ...projectItems, ...actions];
  }, [open, setSound, state.sound]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) => i.label.toLowerCase().includes(q) || i.hint.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => setIndex(0), [query, state.startOpen]);

  // global shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setStart(!state.startOpen);
      }
      if (e.key === "Escape") setStart(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setStart, state.startOpen]);

  useEffect(() => {
    if (state.startOpen) {
      setQuery("");
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [state.startOpen]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && filtered[index]) {
      filtered[index].run();
      setStart(false);
    }
  };

  let lastGroup = "";

  return (
    <AnimatePresence>
      {state.startOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[89] bg-black/20"
            onClick={() => setStart(false)}
            aria-hidden
          />
          <motion.div
            role="dialog"
            aria-label="Start menu"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.2, 0.9, 0.3, 1] }}
            className="aero-strong fixed bottom-16 left-1/2 z-[90] w-[min(560px,calc(100vw-24px))] -translate-x-1/2 overflow-hidden rounded-2xl shadow-window md:bottom-20 md:left-6 md:translate-x-0"
          >
            <div className="hairline-b flex items-center gap-3 px-4 py-3">
              <Search size={16} className="t-faint" aria-hidden />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Search apps, projects, actions…"
                aria-label="Search everything"
                className="w-full bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--text-faint)] focus:outline-none"
              />
              <kbd className="hidden rounded-md border border-[var(--border)] px-1.5 py-0.5 font-mono text-[10px] t-faint md:block">
                ESC
              </kbd>
            </div>

            <ul className="os-scroll max-h-[46vh] overflow-y-auto p-2" role="listbox">
              {filtered.length === 0 && (
                <li className="px-3 py-8 text-center text-sm t-muted">
                  Nothing matches &ldquo;{query}&rdquo;. Try a project or app name.
                </li>
              )}
              {filtered.map((item, i) => {
                const showGroup = item.group !== lastGroup;
                lastGroup = item.group;
                return (
                  <li key={item.id}>
                    {showGroup && (
                      <p className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-[0.2em] t-faint">
                        {item.group}
                      </p>
                    )}
                    <button
                      type="button"
                      role="option"
                      aria-selected={i === index}
                      onMouseEnter={() => setIndex(i)}
                      onClick={() => {
                        item.run();
                        setStart(false);
                      }}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                        i === index ? "bg-white/10" : ""
                      }`}
                    >
                      <span className="text-[var(--accent)]">{item.icon}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm">{item.label}</span>
                        <span className="block truncate text-xs t-faint">{item.hint}</span>
                      </span>
                      {i === index && <ArrowRight size={14} className="t-faint" aria-hidden />}
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="hairline-t flex items-center justify-between px-4 py-2.5 text-[11px] t-faint">
              <span>Benjamin Andre Sackey · Accra, Ghana</span>
              <span className="hidden font-mono md:block">Ctrl+K · ↑↓ · Enter</span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
