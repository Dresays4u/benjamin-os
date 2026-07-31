export type Metric = { value: string; label: string };

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  year: string;
  role: string;
  problem: string;
  approach: string;
  process: string[];
  stack: string[];
  results: string[];
  metrics: Metric[];
  accent: string;
};

export const projects: Project[] = [
  {
    slug: "sec-data-insights",
    title: "SEC Data Insights",
    tagline: "Turning regulatory filings into decisions",
    year: "2025",
    role: "Product Lead & Full Stack Developer",
    problem:
      "Analysts were spending hours manually combing through SEC filings to extract signals, with no unified view of trends across companies or time.",
    approach:
      "Built a data platform that ingests, normalizes and visualizes filing data, pairing a fast search experience with dashboards designed around the questions analysts actually ask.",
    process: [
      "Discovery interviews with analysts to map real workflows",
      "Data model and ingestion pipeline design",
      "Dashboard prototyping and usability testing",
      "Iterative release with feedback loops",
    ],
    stack: ["Next.js", "TypeScript", "Node", "PostgreSQL", "Power BI", "Python"],
    results: [
      "Cut research time per company from hours to minutes",
      "Single source of truth adopted across the analysis team",
      "Search-first UX replaced spreadsheet archaeology",
    ],
    metrics: [
      { value: "85%", label: "less time per research task" },
      { value: "12k+", label: "filings indexed" },
      { value: "3x", label: "faster reporting cycle" },
    ],
    accent: "#5B8CFF",
  },
  {
    slug: "aya-venture-fund",
    title: "Aya Venture Fund",
    tagline: "A digital home for African venture capital",
    year: "2024",
    role: "Project Manager & Digital Strategist",
    problem:
      "The fund had strong deal flow but a weak digital presence — founders and LPs couldn't quickly understand its thesis, portfolio or how to engage.",
    approach:
      "Led a brand-first web build: clarified positioning, designed an editorial site around the investment thesis, and built a lightweight CMS so the team could publish without engineers.",
    process: [
      "Positioning and messaging workshops",
      "Editorial design system and content architecture",
      "CMS-driven build with performance budget",
      "SEO and analytics instrumentation",
    ],
    stack: ["Next.js", "Tailwind CSS", "WordPress (headless)", "Google Analytics"],
    results: [
      "Inbound founder applications doubled within a quarter",
      "Site became the primary reference in LP conversations",
      "Content publishing moved fully in-house",
    ],
    metrics: [
      { value: "2x", label: "inbound applications" },
      { value: "98", label: "Lighthouse performance" },
      { value: "40%", label: "longer average session" },
    ],
    accent: "#9B5CFF",
  },
  {
    slug: "wellscope-inventory",
    title: "Wellscope Inventory System",
    tagline: "Inventory that stays true to the shelf",
    year: "2024",
    role: "Full Stack Developer & PM",
    problem:
      "A growing health retailer ran inventory on spreadsheets — stockouts, over-ordering and no visibility across locations.",
    approach:
      "Designed and shipped a multi-location inventory system with barcode workflows, low-stock alerts and purchasing insights, rolled out branch by branch with on-site training.",
    process: [
      "On-site process mapping at each branch",
      "MVP scoped around the highest-loss workflows",
      "Barcode + alerting pilots in one location",
      "Phased rollout with staff training",
    ],
    stack: ["React", "Node", "TypeScript", "PostgreSQL"],
    results: [
      "Stockouts on top sellers nearly eliminated",
      "Purchasing decisions moved from instinct to data",
      "Every location reconciled daily instead of monthly",
    ],
    metrics: [
      { value: "-70%", label: "stockout incidents" },
      { value: "5", label: "locations onboarded" },
      { value: "daily", label: "reconciliation cadence" },
    ],
    accent: "#5B8CFF",
  },
  {
    slug: "mihretna",
    title: "Mihret'na",
    tagline: "Community giving, made transparent",
    year: "2023",
    role: "Product Builder & UI/UX Designer",
    problem:
      "A community organization collected donations informally, so donors had little visibility into where contributions went — and trust suffered.",
    approach:
      "Built a donation platform with campaign pages, progress tracking and public reporting, designed to make generosity feel visible and accountable.",
    process: [
      "Donor and organizer interviews",
      "Trust-centered UX design",
      "Payments and reporting build",
      "Launch campaign with the community",
    ],
    stack: ["Next.js", "Tailwind CSS", "Node", "Figma"],
    results: [
      "Recurring donations introduced for the first time",
      "Every campaign publicly reports allocation",
      "Donor base grew beyond the immediate community",
    ],
    metrics: [
      { value: "3x", label: "donation volume" },
      { value: "100%", label: "campaigns with public reports" },
      { value: "45%", label: "donors now recurring" },
    ],
    accent: "#9B5CFF",
  },
  {
    slug: "nanik-workforce",
    title: "Nanik Workforce Solutions",
    tagline: "Matching people to work, faster",
    year: "2023",
    role: "Project Manager & SEO Specialist",
    problem:
      "A staffing agency relied on referrals and walk-ins; employers and candidates had no digital way to find or trust them.",
    approach:
      "Delivered a lead-generating site with role listings, candidate intake and an SEO strategy targeting the searches employers actually make.",
    process: [
      "Keyword and competitor research",
      "Conversion-focused information architecture",
      "WordPress build with structured data",
      "Content calendar and local SEO",
    ],
    stack: ["WordPress", "SEO", "Google Analytics", "Figma"],
    results: [
      "Organic search became the top acquisition channel",
      "Candidate intake fully digitized",
      "Ranked on page one for core local hiring terms",
    ],
    metrics: [
      { value: "#1", label: "for core local terms" },
      { value: "60%", label: "of leads from organic" },
      { value: "-50%", label: "time to shortlist" },
    ],
    accent: "#5B8CFF",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
