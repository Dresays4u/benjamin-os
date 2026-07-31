import {
  User,
  FolderOpen,
  History,
  Activity,
  Mail,
  StickyNote,
  FileText,
  MonitorSmartphone,
  type LucideIcon,
} from "lucide-react";
import type { AppId } from "@/components/os/window-manager";

export type AppMeta = { id: AppId; title: string; icon: LucideIcon; hint: string };

export const apps: AppMeta[] = [
  { id: "home", title: "Welcome", icon: MonitorSmartphone, hint: "Introduction" },
  { id: "about", title: "About Me", icon: User, hint: "Story & settings-style profile" },
  { id: "projects", title: "Projects", icon: FolderOpen, hint: "Explorer of case studies" },
  { id: "experience", title: "Experience", icon: History, hint: "Career timeline" },
  { id: "skills", title: "Skills Monitor", icon: Activity, hint: "Task-manager view of the toolkit" },
  { id: "blog", title: "Notes", icon: StickyNote, hint: "Notepad-style writing" },
  { id: "resume", title: "Resume", icon: FileText, hint: "PDF-style viewer" },
  { id: "contact", title: "Contact", icon: Mail, hint: "Mail-style form" },
];

export function appMeta(id: AppId) {
  return apps.find((a) => a.id === id);
}
