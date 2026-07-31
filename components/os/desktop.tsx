"use client";

import dynamic from "next/dynamic";
import { AnimatePresence } from "framer-motion";
import { OSProvider, useOS, type AppId } from "@/components/os/window-manager";
import { Wallpaper } from "@/components/os/wallpaper";
import { Taskbar } from "@/components/os/taskbar";
import { StartMenu } from "@/components/os/start-menu";
import { NotificationCenter } from "@/components/os/notifications";
import { DesktopContextMenu } from "@/components/os/context-menu";
import { Boot } from "@/components/os/boot";
import { Window } from "@/components/os/window";
import { apps } from "@/components/os/apps";
import { HomeApp } from "@/components/apps/home-app";

// Code-split the heavier apps — they load when their window opens.
const AboutApp = dynamic(() => import("@/components/apps/about-app").then((m) => m.AboutApp));
const ProjectsApp = dynamic(() => import("@/components/apps/projects-app").then((m) => m.ProjectsApp));
const CaseStudyApp = dynamic(() => import("@/components/apps/case-study-app").then((m) => m.CaseStudyApp));
const SkillsApp = dynamic(() => import("@/components/apps/skills-app").then((m) => m.SkillsApp));
const ExperienceApp = dynamic(() => import("@/components/apps/experience-app").then((m) => m.ExperienceApp));
const ContactApp = dynamic(() => import("@/components/apps/contact-app").then((m) => m.ContactApp));
const BlogApp = dynamic(() => import("@/components/apps/blog-app").then((m) => m.BlogApp));
const ResumeApp = dynamic(() => import("@/components/apps/resume-app").then((m) => m.ResumeApp));

const sizes: Partial<Record<AppId, { width: number; height: number }>> = {
  home: { width: 680, height: 520 },
  about: { width: 720, height: 560 },
  projects: { width: 900, height: 580 },
  "case-study": { width: 820, height: 580 },
  skills: { width: 780, height: 540 },
  experience: { width: 620, height: 560 },
  contact: { width: 640, height: 540 },
  blog: { width: 780, height: 560 },
  resume: { width: 720, height: 620 },
};

function renderApp(appId: AppId, payload?: string) {
  switch (appId) {
    case "home": return <HomeApp />;
    case "about": return <AboutApp />;
    case "projects": return <ProjectsApp />;
    case "case-study": return <CaseStudyApp slug={payload ?? ""} />;
    case "skills": return <SkillsApp />;
    case "experience": return <ExperienceApp />;
    case "contact": return <ContactApp />;
    case "blog": return <BlogApp />;
    case "resume": return <ResumeApp />;
  }
}

function DesktopIcons() {
  const { open } = useOS();
  const iconApps = apps.filter((a) => ["projects", "about", "contact"].includes(a.id));
  return (
    <div className="absolute left-4 top-6 hidden flex-col gap-2 md:flex" aria-label="Desktop shortcuts">
      {iconApps.map((a) => (
        <button
          key={a.id}
          type="button"
          onDoubleClick={() => open(a.id, a.title)}
          onClick={(e) => e.detail === 1 && undefined}
          onKeyDown={(e) => e.key === "Enter" && open(a.id, a.title)}
          title={`${a.title} — double-click to open`}
          className="group flex w-20 flex-col items-center gap-1.5 rounded-xl p-3 transition-colors hover:bg-white/8 focus-visible:bg-white/8"
        >
          <span className="aero grid h-11 w-11 place-items-center rounded-xl text-[var(--accent)] transition-transform group-hover:scale-105">
            <a.icon size={19} aria-hidden />
          </span>
          <span className="text-center text-[11px] leading-tight t-muted">{a.title}</span>
        </button>
      ))}
    </div>
  );
}

function Shell() {
  const { state } = useOS();
  return (
    <div className="fixed inset-0 overflow-hidden">
      <Wallpaper />
      <Boot />
      {state.booted && <DesktopIcons />}
      <AnimatePresence>
        {state.windows.map((w) => (
          <Window key={w.key} win={w} {...(sizes[w.appId] ?? {})}>
            {renderApp(w.appId, w.payload)}
          </Window>
        ))}
      </AnimatePresence>
      <StartMenu />
      <NotificationCenter />
      <DesktopContextMenu />
      <Taskbar />
    </div>
  );
}

export function Desktop() {
  return (
    <OSProvider>
      <Shell />
    </OSProvider>
  );
}
