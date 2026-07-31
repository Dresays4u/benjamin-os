"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, Pin, PinOff, ExternalLink, Folder } from "lucide-react";
import { projects, type Project } from "@/lib/projects";
import { useOS } from "@/components/os/window-manager";

const categories = ["All", "Product", "Web & SEO", "Data"] as const;
type Category = (typeof categories)[number];

function categoryOf(p: Project): Category {
  if (p.stack.includes("Power BI") || p.slug.includes("sec")) return "Data";
  if (p.stack.includes("WordPress") || p.stack.includes("SEO") || p.stack.includes("WordPress (headless)"))
    return "Web & SEO";
  return "Product";
}

/** File-Explorer-style projects browser: sidebar categories, list, preview panel. */
export function ProjectsApp() {
  const { open, togglePin, state } = useOS();
  const [category, setCategory] = useState<Category>("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Project | null>(projects[0]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const inCat = category === "All" || categoryOf(p) === category;
      const inQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q));
      return inCat && inQuery;
    });
  }, [category, query]);

  return (
    <div className="flex h-full min-h-0">
      {/* Sidebar */}
      <aside className="hairline-r hidden w-44 shrink-0 flex-col p-3 md:flex" aria-label="Project categories">
        <p className="px-2 pb-2 font-mono text-[10px] uppercase tracking-[0.2em] t-faint">
          Categories
        </p>
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            aria-pressed={category === c}
            className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm transition-colors ${
              category === c ? "bg-white/10 text-[var(--text)]" : "t-muted hover:bg-white/5"
            }`}
          >
            <Folder size={14} className={category === c ? "text-[var(--accent)]" : ""} aria-hidden />
            {c}
          </button>
        ))}
      </aside>

      {/* Main list */}
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="hairline-b flex items-center gap-2 px-4 py-2.5">
          <Search size={14} className="t-faint" aria-hidden />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects"
            aria-label="Search projects"
            className="w-full bg-transparent text-sm placeholder:text-[var(--text-faint)] focus:outline-none"
          />
          <span className="shrink-0 font-mono text-[10px] t-faint">{filtered.length} items</span>
        </div>

        <ul className="os-scroll min-h-0 flex-1 overflow-y-auto p-2">
          {filtered.map((p, i) => (
            <motion.li
              key={p.slug}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <button
                type="button"
                onClick={() => setSelected(p)}
                onDoubleClick={() => open("case-study", p.title, p.slug)}
                aria-pressed={selected?.slug === p.slug}
                className={`group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors ${
                  selected?.slug === p.slug ? "bg-white/10" : "hover:bg-white/5"
                }`}
              >
                <span
                  aria-hidden
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-white"
                  style={{ background: `linear-gradient(135deg, ${p.accent}, #8B5CF6)` }}
                >
                  <Folder size={16} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{p.title}</span>
                  <span className="block truncate text-xs t-faint">
                    {p.year} · {categoryOf(p)} · {p.tagline}
                  </span>
                </span>
                <span className="hidden text-[10px] t-faint transition-opacity md:block md:opacity-0 md:group-hover:opacity-100">
                  double-click to open
                </span>
              </button>
            </motion.li>
          ))}
          {filtered.length === 0 && (
            <li className="px-4 py-10 text-center text-sm t-muted">
              No projects match. Clear the search or pick another category.
            </li>
          )}
        </ul>
      </div>

      {/* Preview panel */}
      {selected && (
        <aside className="hairline-r hidden w-64 shrink-0 flex-col border-l border-[var(--border)] p-4 lg:flex" aria-label="Preview">
          <div
            aria-hidden
            className="mb-4 grid aspect-video place-items-center rounded-xl text-white"
            style={{ background: `linear-gradient(135deg, ${selected.accent}33, #8B5CF622)` }}
          >
            <Folder size={26} style={{ color: selected.accent }} />
          </div>
          <h3 className="text-sm font-semibold">{selected.title}</h3>
          <p className="mt-1 text-xs leading-relaxed t-muted">{selected.tagline}</p>
          <dl className="mt-4 space-y-2 text-xs">
            <div className="flex justify-between"><dt className="t-faint">Year</dt><dd>{selected.year}</dd></div>
            <div className="flex justify-between"><dt className="t-faint">Role</dt><dd className="text-right">{selected.role.split(" & ")[0]}</dd></div>
            <div className="flex justify-between"><dt className="t-faint">Stack</dt><dd className="text-right">{selected.stack.slice(0, 3).join(", ")}</dd></div>
          </dl>
          <div className="mt-auto flex gap-2 pt-4">
            <button
              type="button"
              onClick={() => open("case-study", selected.title, selected.slug)}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 py-2 text-xs font-medium text-white transition-transform hover:scale-[1.03]"
            >
              Open <ExternalLink size={12} aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => togglePin(selected.slug)}
              aria-pressed={state.pinned.includes(selected.slug)}
              title={state.pinned.includes(selected.slug) ? "Unpin from taskbar" : "Pin to taskbar"}
              className="aero grid place-items-center rounded-lg px-3 py-2 transition-colors hover:bg-white/12"
            >
              {state.pinned.includes(selected.slug) ? (
                <PinOff size={13} aria-hidden />
              ) : (
                <Pin size={13} aria-hidden />
              )}
            </button>
          </div>
        </aside>
      )}
    </div>
  );
}
