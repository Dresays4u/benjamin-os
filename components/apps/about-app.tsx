import { MapPin, Briefcase, Layers, TrendingUp } from "lucide-react";

const cards = [
  {
    icon: Briefcase,
    title: "What I do",
    body: "Lead digital projects end to end — scoping, design, build, launch — as PM, developer and strategist in one.",
  },
  {
    icon: Layers,
    title: "How I work",
    body: "Outcome first. Every project starts with one sentence: this succeeds if ___ changes by ___.",
  },
  {
    icon: TrendingUp,
    title: "What changes",
    body: "Leads, rankings, hours saved, stockouts avoided. Products are measured after launch, not just shipped.",
  },
];

export function AboutApp() {
  return (
    <div className="p-6 md:p-8">
      {/* Settings-style header */}
      <div className="mb-8 flex items-center gap-5">
        <div className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#0078D4] to-[#8B5CF6] text-xl font-semibold text-white">
          BS
        </div>
        <div>
          <h1 className="text-xl font-semibold">Benjamin Andre Sackey</h1>
          <p className="text-sm t-muted">Project Manager · Full Stack Developer · Digital Strategist</p>
          <p className="mt-1 inline-flex items-center gap-1.5 text-xs t-faint">
            <MapPin size={12} aria-hidden /> Accra, Ghana (GMT)
          </p>
        </div>
      </div>

      <div className="mb-8 space-y-4 leading-relaxed t-muted">
        <p>
          Most digital projects don&apos;t fail because of code — they fail in the gaps between
          what the business needs, what the design promises, and what engineering ships. My career
          has been about closing those gaps from the inside.
        </p>
        <p>
          I started as a junior frontend developer, moved through digital marketing (where I
          learned that nothing matters if no one finds it), taught web development to over a
          hundred students, and now lead cross-functional product teams. Each role added a lens;
          together they mean I can speak engineer, designer and stakeholder fluently.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {cards.map((c) => (
          <div key={c.title} className="aero rounded-xl p-4 transition-colors hover:bg-white/12">
            <c.icon size={17} className="text-[var(--accent)]" aria-hidden />
            <h2 className="mt-3 text-sm font-medium">{c.title}</h2>
            <p className="mt-1.5 text-xs leading-relaxed t-muted">{c.body}</p>
          </div>
        ))}
      </div>

      <div className="aero mt-6 flex aspect-[3/1] items-center justify-center rounded-xl">
        <p className="font-mono text-xs t-faint">Professional photo — replace in AboutApp</p>
      </div>
    </div>
  );
}
