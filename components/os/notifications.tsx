"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Award, BadgeCheck, GraduationCap, Trophy } from "lucide-react";
import { useOS } from "@/components/os/window-manager";

const notifications = [
  {
    icon: Trophy,
    title: "Project shipped",
    body: "Wellscope Inventory rolled out to its 5th location.",
    time: "This year",
  },
  {
    icon: BadgeCheck,
    title: "Certification",
    body: "Google Project Management Professional Certificate.",
    time: "Certified",
  },
  {
    icon: GraduationCap,
    title: "Teaching",
    body: "Trained 100+ students as a web development instructor.",
    time: "Milestone",
  },
  {
    icon: Award,
    title: "SEO result",
    body: "Nanik Workforce ranks #1 for its core local hiring terms.",
    time: "Ongoing",
  },
];

export function NotificationCenter() {
  const { state, setNotifications } = useOS();
  return (
    <AnimatePresence>
      {state.notificationsOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[89]"
            onClick={() => setNotifications(false)}
            aria-hidden
          />
          <motion.aside
            role="dialog"
            aria-label="Notification center"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.26, ease: [0.2, 0.9, 0.3, 1] }}
            className="aero-strong fixed bottom-16 right-2 z-[90] w-[min(360px,calc(100vw-16px))] overflow-hidden rounded-2xl shadow-window md:bottom-20 md:right-6"
          >
            <p className="hairline-b px-4 py-3 text-sm font-medium">Achievements</p>
            <ul className="p-2">
              {notifications.map((n, i) => (
                <motion.li
                  key={n.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className="flex items-start gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-white/5"
                >
                  <span className="mt-0.5 rounded-lg bg-[#0078D4]/15 p-2 text-[var(--accent)]">
                    <n.icon size={15} aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-medium">{n.title}</span>
                      <span className="shrink-0 text-[10px] t-faint">{n.time}</span>
                    </span>
                    <span className="mt-0.5 block text-xs leading-relaxed t-muted">{n.body}</span>
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
