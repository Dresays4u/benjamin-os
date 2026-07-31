"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Activity, Cpu } from "lucide-react";

type Skill = { name: string; load: number; detail: string };

const skills: Skill[] = [
  { name: "React / Next.js", load: 92, detail: "App Router, RSC, performance profiling" },
  { name: "TypeScript", load: 90, detail: "Strict typing across the stack" },
  { name: "Project Management", load: 95, detail: "Scoping, roadmaps, outcome-driven delivery" },
  { name: "WordPress", load: 93, detail: "Custom themes, headless, rescues" },
  { name: "UI/UX (Figma)", load: 86, detail: "Wireframes to dev-ready systems" },
  { name: "SEO", load: 90, detail: "Technical SEO, structured data, content" },
  { name: "Node / APIs", load: 84, detail: "Services and integrations" },
  { name: "Analytics / Power BI", load: 80, detail: "Dashboards stakeholders read" },
  { name: "Python", load: 74, detail: "Data pipelines, automation" },
  { name: "AI Integration", load: 78, detail: "Assistants, drafting, structuring" },
];

/** Deterministic pseudo-random wave so SSR/CSR match, animated after mount. */
function Sparkline({ base, color }: { base: number; color: string }) {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setT((v) => v + 1), 900);
    return () => clearInterval(id);
  }, []);
  const points = Array.from({ length: 24 }, (_, i) => {
    const wave =
      Math.sin((i + t) * 0.7) * 6 + Math.sin((i + t) * 0.23 + base) * 5;
    const y = 30 - ((base / 100) * 20 + wave * 0.35);
    return `${(i / 23) * 100},${Math.max(3, Math.min(29, y))}`;
  }).join(" ");
  return (
    <svg viewBox="0 0 100 32" className="h-8 w-full" aria-hidden preserveAspectRatio="none">
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
        style={{ transition: "all 0.9s linear" }}
      />
    </svg>
  );
}

/** Task-Manager-style skills view: live-looking graphs + utilization bars. */
export function SkillsApp() {
  const [selected, setSelected] = useState<Skill>(skills[0]);

  return (
    <div className="flex h-full min-h-0 flex-col md:flex-row">
      <div className="os-scroll min-h-0 flex-1 overflow-y-auto p-3">
        <div className="hairline-b mb-2 flex items-center justify-between px-2 pb-2">
          <p className="inline-flex items-center gap-2 text-xs font-medium t-muted">
            <Activity size={13} className="text-[#00C853]" aria-hidden /> Processes — 10 running
          </p>
          <p className="font-mono text-[10px] t-faint">sorted by utilization</p>
        </div>
        <ul>
          {skills.map((s, i) => (
            <motion.li
              key={s.name}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <button
                type="button"
                onClick={() => setSelected(s)}
                aria-pressed={selected.name === s.name}
                className={`grid w-full grid-cols-[1fr_auto_64px] items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                  selected.name === s.name ? "bg-white/10" : "hover:bg-white/5"
                }`}
              >
                <span className="truncate text-sm">{s.name}</span>
                <span className="h-1.5 w-24 overflow-hidden rounded-full bg-white/10 md:w-32">
                  <motion.span
                    initial={{ width: 0 }}
                    animate={{ width: `${s.load}%` }}
                    transition={{ duration: 0.8, delay: 0.2 + i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                    className="block h-full rounded-full"
                    style={{
                      background: s.load > 88 ? "#00C853" : s.load > 80 ? "#0078D4" : "#8B5CF6",
                    }}
                  />
                </span>
                <span className="text-right font-mono text-xs t-muted">{s.load}%</span>
              </button>
            </motion.li>
          ))}
        </ul>
      </div>

      <aside className="hairline-t w-full shrink-0 border-[var(--border)] p-4 md:hairline-t md:w-64 md:border-l md:border-t-0" aria-label="Skill detail">
        <p className="inline-flex items-center gap-2 text-xs font-medium t-muted">
          <Cpu size={13} className="text-[var(--accent)]" aria-hidden /> {selected.name}
        </p>
        <div className="aero mt-3 rounded-xl p-3">
          <Sparkline base={selected.load} color="#0078D4" />
          <p className="mt-1 text-right font-mono text-[10px] t-faint">utilization over time</p>
        </div>
        <p className="mt-3 text-xs leading-relaxed t-muted">{selected.detail}</p>
        <dl className="mt-4 space-y-1.5 font-mono text-[11px] t-faint">
          <div className="flex justify-between"><dt>Status</dt><dd className="text-[#00C853]">Running</dd></div>
          <div className="flex justify-between"><dt>Depth</dt><dd>{selected.load}%</dd></div>
          <div className="flex justify-between"><dt>Since</dt><dd>2018</dd></div>
        </dl>
      </aside>
    </div>
  );
}
