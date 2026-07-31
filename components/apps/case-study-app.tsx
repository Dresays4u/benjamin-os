"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getProject } from "@/lib/projects";

const tabs = ["Overview", "Problem", "Process", "Results", "Gallery"] as const;
type Tab = (typeof tabs)[number];

/** Case study styled like a code editor: file tabs, line-numbered gutter feel. */
export function CaseStudyApp({ slug }: { slug: string }) {
  const p = getProject(slug);
  const [tab, setTab] = useState<Tab>("Overview");
  if (!p) return <p className="p-8 text-sm t-muted">Project not found.</p>;

  return (
    <div className="flex h-full min-h-0 flex-col">
      {/* editor-style tab strip */}
      <div className="hairline-b flex shrink-0 items-center gap-1 overflow-x-auto px-2 pt-2" role="tablist" aria-label="Case study sections">
        {tabs.map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`relative shrink-0 rounded-t-lg px-4 py-2 font-mono text-xs transition-colors ${
              tab === t ? "bg-white/8 text-[var(--text)]" : "t-faint hover:text-[var(--text)]"
            }`}
          >
            {t.toLowerCase()}.md
            {tab === t && (
              <motion.span
                layoutId={`tab-${slug}`}
                className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-[var(--accent)]"
              />
            )}
          </button>
        ))}
      </div>

      <div className="os-scroll min-h-0 flex-1 overflow-y-auto p-6 md:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            {tab === "Overview" && (
              <div>
                <p className="font-mono text-xs" style={{ color: p.accent }}>
                  {p.year} · {p.role}
                </p>
                <h1 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">{p.title}</h1>
                <p className="mt-2 t-muted">{p.tagline}</p>
                <dl className="mt-8 grid grid-cols-3 gap-3">
                  {p.metrics.map((m) => (
                    <div key={m.label} className="aero rounded-xl p-4">
                      <dd className="text-2xl font-semibold" style={{ color: p.accent }}>
                        {m.value}
                      </dd>
                      <dt className="mt-1 text-xs leading-snug t-muted">{m.label}</dt>
                    </div>
                  ))}
                </dl>
                <h2 className="mt-8 text-sm font-medium">Stack</h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <li key={s} className="aero rounded-full px-3 py-1 font-mono text-[11px] t-muted">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {tab === "Problem" && (
              <div className="max-w-xl space-y-6">
                <section>
                  <h2 className="mb-2 text-sm font-medium text-[var(--accent)]">The problem</h2>
                  <p className="leading-relaxed t-muted">{p.problem}</p>
                </section>
                <section>
                  <h2 className="mb-2 text-sm font-medium text-[var(--accent)]">The approach</h2>
                  <p className="leading-relaxed t-muted">{p.approach}</p>
                </section>
              </div>
            )}

            {tab === "Process" && (
              <ol className="max-w-xl space-y-3">
                {p.process.map((step, i) => (
                  <li key={step} className="aero flex items-start gap-3 rounded-xl p-4">
                    <span className="font-mono text-xs" style={{ color: p.accent }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm t-muted">{step}</span>
                  </li>
                ))}
              </ol>
            )}

            {tab === "Results" && (
              <ul className="max-w-xl space-y-3">
                {p.results.map((r) => (
                  <li key={r} className="flex items-start gap-3 text-sm t-muted">
                    <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00C853]" />
                    {r}
                  </li>
                ))}
              </ul>
            )}

            {tab === "Gallery" && (
              <div className="grid gap-3 sm:grid-cols-2">
                {[1, 2, 3, 4].map((n) => (
                  <div
                    key={n}
                    className="aero grid aspect-video place-items-center rounded-xl"
                    style={{ background: `linear-gradient(135deg, ${p.accent}14, transparent)` }}
                  >
                    <span className="font-mono text-[11px] t-faint">
                      {p.slug}-{n}.png
                    </span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
