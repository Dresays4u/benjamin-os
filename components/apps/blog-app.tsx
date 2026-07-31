"use client";

import { useState } from "react";

type Post = {
  id: string;
  title: string;
  date: string;
  paragraphs: string[];
  code?: { lang: string; lines: string[] };
};

const posts: Post[] = [
  {
    id: "products-not-websites",
    title: "stop-building-websites.txt",
    date: "2026-05-14",
    paragraphs: [
      "Every brief I receive says 'we need a website.' Almost none of them actually need a website. They need more leads, less manual work, or more trust — and a website happens to be one way to get there.",
      "Before any design or code, I write one sentence: 'This project succeeds if ___ changes by ___.' That sentence decides the scope, the stack, and what gets cut when time runs short.",
      "A website is what you shipped. A product is what it did. Build the second one.",
    ],
  },
  {
    id: "seo-product-feature",
    title: "seo-is-a-product-feature.txt",
    date: "2026-03-02",
    paragraphs: [
      "By the time a product ships, the biggest SEO decisions — architecture, rendering, performance — were already made by engineers who never thought about search.",
      "Rendering strategy, URL structure, structured data and Core Web Vitals set your ceiling. Content only determines how close you get to it.",
    ],
    code: {
      lang: "ts",
      lines: [
        "// generate metadata from data, not by hand",
        "export function projectSchema(p: Project) {",
        "  return {",
        "    '@type': 'CreativeWork',",
        "    name: p.title,",
        "    author: { '@type': 'Person', name: site.name },",
        "  };",
        "}",
      ],
    },
  },
  {
    id: "ai-earns-its-place",
    title: "where-ai-earns-its-place.txt",
    date: "2026-01-20",
    paragraphs: [
      "AI is a component, not a strategy — it earns its place only where it removes real work: summarizing the pile, drafting for a human to edit, structuring the unstructured.",
      "The test I apply before adding any AI feature: if this worked perfectly, whose hour does it give back? No name and no hour means it's decoration.",
    ],
  },
];

/** Notepad-style writing app with a simple syntax-highlighted code block. */
export function BlogApp() {
  const [active, setActive] = useState<Post>(posts[0]);

  const highlight = (line: string) => {
    // extremely small "highlighter": comments, strings, keywords
    if (line.trim().startsWith("//")) return <span className="text-[#00C853]/80">{line}</span>;
    const parts = line.split(/('[^']*')/g);
    return parts.map((part, i) =>
      part.startsWith("'") ? (
        <span key={i} className="text-[#CE9178]">{part}</span>
      ) : (
        <span key={i}>
          {part.split(/\b(export|function|return|const)\b/g).map((tok, j) =>
            ["export", "function", "return", "const"].includes(tok) ? (
              <span key={j} className="text-[#8B5CF6]">{tok}</span>
            ) : (
              <span key={j}>{tok}</span>
            )
          )}
        </span>
      )
    );
  };

  return (
    <div className="flex h-full min-h-0">
      <aside className="hairline-r w-44 shrink-0 overflow-y-auto p-2 os-scroll" aria-label="Notes">
        {posts.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setActive(p)}
            aria-pressed={active.id === p.id}
            className={`block w-full rounded-lg px-2.5 py-2 text-left transition-colors ${
              active.id === p.id ? "bg-white/10" : "hover:bg-white/5"
            }`}
          >
            <span className="block truncate font-mono text-xs">{p.title}</span>
            <span className="block font-mono text-[10px] t-faint">{p.date}</span>
          </button>
        ))}
      </aside>

      <article className="os-scroll min-h-0 flex-1 overflow-y-auto p-6 font-mono text-sm leading-7 md:p-8">
        <h1 className="mb-1 text-base font-semibold">{active.title}</h1>
        <p className="mb-6 text-[11px] t-faint">last modified {active.date}</p>
        {active.paragraphs.map((para) => (
          <p key={para.slice(0, 24)} className="mb-5 max-w-xl t-muted">
            {para}
          </p>
        ))}
        {active.code && (
          <pre className="aero mt-2 max-w-xl overflow-x-auto rounded-xl p-4 text-xs leading-6">
            <code>
              {active.code.lines.map((line, i) => (
                <span key={i} className="block">
                  <span className="mr-4 inline-block w-4 select-none text-right t-faint">{i + 1}</span>
                  {highlight(line)}
                </span>
              ))}
            </code>
          </pre>
        )}
      </article>
    </div>
  );
}
