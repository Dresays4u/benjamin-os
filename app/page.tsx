import { Desktop } from "@/components/os/desktop";
import { site } from "@/lib/site";

function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    email: `mailto:${site.email}`,
    jobTitle: "Project Manager & Full Stack Developer",
    address: { "@type": "PostalAddress", addressLocality: "Accra", addressCountry: "GH" },
    sameAs: Object.values(site.socials),
  };
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}

export default function Page() {
  return (
    <>
      <JsonLd />
      {/* Semantic, crawlable summary for search engines & no-JS — visually hidden under the OS shell */}
      <div className="sr-only">
        <h1>Andre — Project Manager, Full Stack Developer, Digital Strategist</h1>
        <p>
          Portfolio of Andre, based in Accra, Ghana. Projects include SEC Data
          Insights, Aya Venture Fund, Wellscope Inventory System, Mihret&apos;na and Nanik
          Workforce Solutions. Skills include React, Next.js, TypeScript, Node, WordPress, SEO,
          UI/UX design and project management. Contact: {site.email}.
        </p>
      </div>
      <Desktop />
    </>
  );
}
