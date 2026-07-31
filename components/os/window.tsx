"use client";

import { type ReactNode } from "react";
import { motion, useDragControls, useReducedMotion } from "framer-motion";
import { X, Minus, Square, Copy } from "lucide-react";
import { useOS, type OSWindow } from "@/components/os/window-manager";
import { appMeta } from "@/components/os/apps";

export function Window({
  win,
  children,
  width = 780,
  height = 560,
}: {
  win: OSWindow;
  children: ReactNode;
  width?: number;
  height?: number;
}) {
  const { close, focus, minimize, toggleMaximize, state } = useOS();
  const reduced = useReducedMotion();
  const dragControls = useDragControls();
  const meta = appMeta(win.appId);
  const Icon = meta?.icon;
  const focused = state.windows.every((w) => w.minimized || w.z <= win.z);

  const positioned = !win.maximized;

  return (
    <motion.section
      role="dialog"
      aria-label={win.title}
      initial={reduced ? false : { opacity: 0, scale: 0.92, y: 24 }}
      animate={{
        opacity: win.minimized ? 0 : 1,
        scale: win.minimized ? 0.92 : 1,
      }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.16 } }}
      transition={{ duration: 0.3, ease: [0.2, 0.9, 0.3, 1] }}
      drag={positioned && !reduced}
      dragControls={dragControls}
      dragListener={false}
      dragMomentum={false}
      dragElastic={0}
      onPointerDown={() => focus(win.key)}
      style={
        positioned
          ? { zIndex: win.z, left: win.pos.x, top: win.pos.y, width, height }
          : { zIndex: win.z }
      }
      className={
        (positioned
          ? "fixed max-w-[calc(100vw-24px)] md:max-h-[calc(100dvh-120px)] "
          : "fixed inset-2 bottom-16 md:inset-6 md:bottom-20 ") +
        // Mobile: every window becomes a stacked full-screen sheet
        "max-md:!left-0 max-md:!top-0 max-md:!h-[calc(100dvh-3.5rem)] max-md:!w-full max-md:!max-w-full " +
        (win.minimized ? "pointer-events-none" : "")
      }
    >
      <div
        className={`aero-strong flex h-full w-full flex-col overflow-hidden rounded-xl shadow-window transition-opacity duration-200 max-md:rounded-none ${
          focused ? "opacity-100" : "opacity-90"
        }`}
      >
        <header
          className="hairline-b flex shrink-0 cursor-default select-none items-center gap-2 px-3 py-2"
          onPointerDown={(e) => positioned && dragControls.start(e)}
          onDoubleClick={() => toggleMaximize(win.key)}
          style={{ touchAction: "none" }}
        >
          <span className="text-[var(--accent)]">{Icon ? <Icon size={14} aria-hidden /> : null}</span>
          <h2 className="flex-1 truncate text-xs font-medium t-muted">{win.title}</h2>
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label={`Minimize ${win.title}`}
              onClick={() => minimize(win.key)}
              onPointerDown={(e) => e.stopPropagation()}
              className="rounded-md p-1.5 t-muted transition-colors hover:bg-white/10 hover:text-[var(--text)]"
            >
              <Minus size={13} aria-hidden />
            </button>
            <button
              type="button"
              aria-label={win.maximized ? `Restore ${win.title}` : `Maximize ${win.title}`}
              onClick={() => toggleMaximize(win.key)}
              onPointerDown={(e) => e.stopPropagation()}
              className="hidden rounded-md p-1.5 t-muted transition-colors hover:bg-white/10 hover:text-[var(--text)] md:block"
            >
              {win.maximized ? <Copy size={12} aria-hidden /> : <Square size={11} aria-hidden />}
            </button>
            <button
              type="button"
              aria-label={`Close ${win.title}`}
              onClick={() => close(win.key)}
              onPointerDown={(e) => e.stopPropagation()}
              className="rounded-md p-1.5 t-muted transition-colors hover:bg-red-500/80 hover:text-white"
            >
              <X size={13} aria-hidden />
            </button>
          </div>
        </header>
        <div className="os-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain">
          {children}
        </div>
      </div>
    </motion.section>
  );
}
