import { Download, Printer } from "lucide-react";
import { site } from "@/lib/site";

/** PDF-viewer-style resume: toolbar + white "page". Link a real PDF at /resume.pdf. */
export function ResumeApp() {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="hairline-b flex items-center justify-between px-4 py-2">
        <p className="font-mono text-xs t-faint">resume-benjamin-sackey.pdf · 1 page</p>
        <div className="flex gap-1">
          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs t-muted transition-colors hover:bg-white/10 hover:text-[var(--text)]"
          >
            <Download size={13} aria-hidden /> Download
          </a>
          <span className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs t-faint">
            <Printer size={13} aria-hidden /> Print
          </span>
        </div>
      </div>

      <div className="os-scroll min-h-0 flex-1 overflow-y-auto bg-black/20 p-4 md:p-6">
        <div className="mx-auto max-w-xl rounded-md bg-white p-8 text-[#1a1a1a] shadow-window-light md:p-10">
          <h1 className="text-xl font-bold tracking-tight">Benjamin Andre Sackey</h1>
          <p className="mt-0.5 text-xs text-[#555]">
            Project Manager · Full Stack Developer · Digital Strategist — {site.location}
          </p>

          <h2 className="mt-6 border-b border-[#ddd] pb-1 text-[11px] font-bold uppercase tracking-widest text-[#0078D4]">
            Summary
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[#333]">
            Product builder who combines project management, engineering, design and marketing to
            ship digital products that solve business problems — measured in leads, rankings,
            retention and hours saved.
          </p>

          <h2 className="mt-5 border-b border-[#ddd] pb-1 text-[11px] font-bold uppercase tracking-widest text-[#0078D4]">
            Experience
          </h2>
          <ul className="mt-2 space-y-2.5 text-xs text-[#333]">
            <li>
              <p className="font-semibold">Project Manager — 2023–Present</p>
              <p className="text-[#555]">Leads cross-functional delivery of data platforms, inventory systems and web products.</p>
            </li>
            <li>
              <p className="font-semibold">Web Developer — 2021–2023</p>
              <p className="text-[#555]">Full stack builds: Wellscope Inventory, Mihret&apos;na, Nanik Workforce.</p>
            </li>
            <li>
              <p className="font-semibold">Instructor — 2020</p>
              <p className="text-[#555]">Trained 100+ students in web development fundamentals.</p>
            </li>
            <li>
              <p className="font-semibold">Digital Marketing — 2019</p>
              <p className="text-[#555]">SEO and analytics-driven campaigns for local businesses.</p>
            </li>
          </ul>

          <h2 className="mt-5 border-b border-[#ddd] pb-1 text-[11px] font-bold uppercase tracking-widest text-[#0078D4]">
            Skills
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[#333]">
            React · Next.js · TypeScript · Node · WordPress · Shopify · Tailwind · Figma · SEO ·
            Google Analytics · Power BI · Python · Git
          </p>

          <p className="mt-6 text-[10px] text-[#999]">
            {site.email} · {site.socials.linkedin.replace("https://www.", "")}
          </p>
        </div>
      </div>
    </div>
  );
}
