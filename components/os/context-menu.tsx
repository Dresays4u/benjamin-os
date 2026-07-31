"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FolderOpen, Mail, FileText, RefreshCw, Palette } from "lucide-react";
import { useOS } from "@/components/os/window-manager";

/** Right-click desktop menu with genuinely useful actions. */
export function DesktopContextMenu() {
  const { open, setStart } = useOS();
  const [menu, setMenu] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const onContext = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // only on the bare desktop, not inside windows/taskbar
      if (target.closest("[role='dialog']") || target.closest("nav")) return;
      e.preventDefault();
      setMenu({ x: Math.min(e.clientX, innerWidth - 220), y: Math.min(e.clientY, innerHeight - 220) });
    };
    const onClick = () => setMenu(null);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(null);
    window.addEventListener("contextmenu", onContext);
    window.addEventListener("click", onClick);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("contextmenu", onContext);
      window.removeEventListener("click", onClick);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const items = [
    { icon: FolderOpen, label: "Open Projects", run: () => open("projects", "Projects") },
    { icon: FileText, label: "View Resume", run: () => open("resume", "Resume — Benjamin Andre Sackey") },
    { icon: Mail, label: "Contact Benjamin", run: () => open("contact", "Contact") },
    { icon: Palette, label: "Search everything", run: () => setStart(true) },
    { icon: RefreshCw, label: "Refresh", run: () => location.reload() },
  ];

  return (
    <AnimatePresence>
      {menu && (
        <motion.ul
          role="menu"
          aria-label="Desktop menu"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.14 }}
          style={{ left: menu.x, top: menu.y }}
          className="aero-strong fixed z-[95] w-52 overflow-hidden rounded-xl p-1.5 shadow-window"
        >
          {items.map((item) => (
            <li key={item.label} role="none">
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  item.run();
                  setMenu(null);
                }}
                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm t-muted transition-colors hover:bg-white/10 hover:text-[var(--text)]"
              >
                <item.icon size={14} className="text-[var(--accent)]" aria-hidden />
                {item.label}
              </button>
            </li>
          ))}
        </motion.ul>
      )}
    </AnimatePresence>
  );
}
