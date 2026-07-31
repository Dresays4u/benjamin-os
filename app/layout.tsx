import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
// sandbox stub
// @ts-expect-error - CSS import types are provided by Next.js
import "./globals.css";
import { site } from "@/lib/site";

const inter = { variable: "" };

export const viewport: Viewport = {
  themeColor: "#090909",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "DreOS — Andre, Project Manager & Full Stack Developer",
    template: "%s — DreOS",
  },
  description:
    "An operating-system-inspired portfolio. Andre: Project Manager, Full Stack Developer and Digital Strategist building products that solve business problems.",
  keywords: [
    "Benjamin Andre Sackey",
    "Project Manager",
    "Full Stack Developer",
    "Digital Strategist",
    "Portfolio",
    "Accra Ghana",
  ],
  authors: [{ name: site.name, url: site.url }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: "DreOS",
    title: "DreOS — the portfolio of Andre",
    description:
      "Every section is an application. Open the projects, inspect the skills, read the changelog of a career.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "DreOS" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "DreOS — Andre",
    description: "An operating-system-inspired portfolio for a builder of digital products.",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} ${inter.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
