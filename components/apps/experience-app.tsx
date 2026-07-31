"use client";

import { motion } from "framer-motion";

const steps = [
  { period: "2018", role: "Junior Frontend Developer", note: "First production interfaces. Learned that pixels are promises." },
  { period: "2019", role: "Digital Marketing", note: "The other half of products: nothing matters if no one finds it." },
  { period: "2020", role: "Instructor", note: "Taught web development to 100+ students — teaching is compound learning." },
  { period: "2021–23", role: "Web Developer", note: "Full stack builds: inventory systems, donation platforms, lead engines." },
  { period: "2023–Now", role: "Project Manager", note: "Leading cross-functional teams from strategy to shipped outcomes." },
];

export function ExperienceApp() {
  return (
    <div className="p-6 md:p-8">
      <h1 className="text-lg font-semibold">Career timeline</h1>
      <p className="mt-1 text-sm t-muted">Every role added a lens. Scroll the journey.</p>

      <ol className="relative mt-8 space-y-6 border-l border-[var(--border)] pl-6">
        {steps.map((s, i) => (
          <motion.li
            key={s.role}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
            className="relative"
          >
            <span
              aria-hidden
              className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--desk)] bg-[var(--accent)]"
            />
            <p className="font-mono text-xs text-[var(--accent)]">{s.period}</p>
            <h2 className="mt-1 text-sm font-medium">{s.role}</h2>
            <p className="mt-1 max-w-md text-sm leading-relaxed t-muted">{s.note}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
