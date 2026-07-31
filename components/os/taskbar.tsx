"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Search,
  Moon,
  Sun,
  Bell,
  Pin,
} from "lucide-react";
import { useOS } from "@/components/os/window-manager";
import { apps } from "@/components/os/apps";
import { getProject } from "@/lib/projects";
import { site } from "@/lib/site";

function Clock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  if (!now) return <span className="w-14" aria-hidden />;
  return (
    <time
      dateTime={now.toISOString()}
      className="hidden text-right text-[11px] leading-tight t-muted sm:block"
    >
      {now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
      <br />
      {now.toLocaleDateString([], { month: "short", day: "numeric" })}
    </time>
  );
}

function useTheme() {
  const [light, setLight] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle("light", light);
  }, [light]);
  return { light, toggle: () => setLight((v) => !v) };
}

export function Taskbar() {
  const { state, open, focus, minimize, setStart, setNotifications } = useOS();
  const { light, toggle } = useTheme();

  const taskbarApps = apps.filter((a) => a.id !== "home");

  return (
    <nav
      aria-label="Taskbar"
      className="aero fixed inset-x-0 bottom-0 z-[80] flex h-14 items-center gap-1 px-2 shadow-taskbar md:inset-x-4 md:bottom-3 md:rounded-2xl"
    >
      {/* Start */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setStart(!state.startOpen)}
        aria-expanded={state.startOpen}
        aria-haspopup="dialog"
        aria-label="Open Start"
        className="flex h-10 items-center gap-2 rounded-xl bg-gradient-to-br from-[#0078D4] to-[#8B5CF6] px-3 text-sm font-medium text-white"
      >
        <span className="grid grid-cols-2 gap-[2px]" aria-hidden>
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="h-1.5 w-1.5 rounded-[2px] bg-white/90" />
          ))}
        </span>
        <span className="hidden md:inline">Start</span>
      </motion.button>

      {/* App buttons */}
      <div className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto px-1">
        {taskbarApps.map((a) => {
          const win = state.windows.find((w) => w.key === a.id);
          const active = win && !win.minimized;
          return (
            <motion.button
              key={a.id}
              type="button"
              whileHover={{ y: -3 }}
              transition={{ duration: 0.18 }}
              onClick={() => {
                if (!win) return open(a.id, a.title);
                if (win.minimized) return focus(win.key);
                return minimize(win.key);
              }}
              aria-label={a.title}
              aria-pressed={!!active}
              title={a.title}
              className={`relative grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-colors ${
                active ? "bg-white/12" : "hover:bg-white/8"
              }`}
            >
              <a.icon size={17} className={active ? "text-[var(--accent)]" : "t-muted"} aria-hidden />
              {win ? (
                <span
                  aria-hidden
                  className={`absolute bottom-1 h-[3px] rounded-full transition-all ${
                    active ? "w-4 bg-[var(--accent)]" : "w-1.5 bg-[var(--text-faint)]"
                  }`}
                />
              ) : null}
            </motion.button>
          );
        })}

        {/* Pinned projects (session) */}
        {state.pinned.map((slug) => {
          const p = getProject(slug);
          if (!p) return null;
          const key = `case-study:${slug}`;
          const win = state.windows.find((w) => w.key === key);
          const active = win && !win.minimized;
          return (
            <motion.button
              key={slug}
              type="button"
              whileHover={{ y: -3 }}
              onClick={() =>
                win ? (win.minimized ? focus(key) : minimize(key)) : open("case-study", p.title, slug)
              }
              aria-label={`Pinned: ${p.title}`}
              title={p.title}
              className={`relative grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-colors ${
                active ? "bg-white/12" : "hover:bg-white/8"
              }`}
            >
              <Pin size={15} className="text-[#8B5CF6]" aria-hidden />
              {win ? (
                <span
                  aria-hidden
                  className={`absolute bottom-1 h-[3px] rounded-full ${
                    active ? "w-4 bg-[#8B5CF6]" : "w-1.5 bg-[var(--text-faint)]"
                  }`}
                />
              ) : null}
            </motion.button>
          );
        })}
      </div>

      {/* System tray */}
      <div className="flex items-center gap-0.5">
        <button
          type="button"
          onClick={() => setStart(true)}
          aria-label="Search (Ctrl+K)"
          title="Search — Ctrl+K"
          className="grid h-10 w-10 place-items-center rounded-xl t-muted transition-colors hover:bg-white/8 hover:text-[var(--text)]"
        >
          <Search size={16} aria-hidden />
        </button>
        <button
          type="button"
          onClick={toggle}
          aria-label={light ? "Switch to dark theme" : "Switch to light theme"}
          className="grid h-10 w-10 place-items-center rounded-xl t-muted transition-colors hover:bg-white/8 hover:text-[var(--text)]"
        >
          {light ? <Moon size={16} aria-hidden /> : <Sun size={16} aria-hidden />}
        </button>
        <button
          type="button"
          onClick={() => setNotifications(!state.notificationsOpen)}
          aria-expanded={state.notificationsOpen}
          aria-label="Notification center"
          className="grid h-10 w-10 place-items-center rounded-xl t-muted transition-colors hover:bg-white/8 hover:text-[var(--text)]"
        >
          <Bell size={16} aria-hidden />
        </button>
        <a
          href={site.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="hidden h-10 w-10 place-items-center rounded-xl t-muted transition-colors hover:bg-white/8 hover:text-[var(--text)] sm:grid"
        >
          <Github size={16} aria-hidden />
        </a>
        <a
          href={site.socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="hidden h-10 w-10 place-items-center rounded-xl t-muted transition-colors hover:bg-white/8 hover:text-[var(--text)] sm:grid"
        >
          <Linkedin size={16} aria-hidden />
        </a>
        <div className="mx-1 hidden h-6 w-px bg-[var(--border)] sm:block" aria-hidden />
        <Clock />
      </div>
    </nav>
  );
}
