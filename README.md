# BenjaminOS — an operating-system-inspired portfolio

"Microsoft designed a portfolio in 2026." Built with Next.js 15, React 19, TypeScript, Tailwind CSS and Framer Motion. Not a Windows clone — a modern Fluent/Aero-inspired shell where every section is an application.

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (verified passing)
```

## The OS

- **Boot → login → desktop** sequence on first visit (skipped for the rest of the session via sessionStorage; skipped entirely under prefers-reduced-motion). Optional startup chime (WebAudio, toggle in the Start menu — off by default).
- **Windows**: draggable by title bar (desktop), minimize / maximize / close, focus and z-ordering, cascade positioning, double-click the title bar to maximize. On mobile every window becomes a full-screen stacked sheet.
- **Taskbar**: Start button, app buttons with running indicators, session-pinned projects, search, dark/light theme toggle, notification bell, GitHub/LinkedIn, live clock. Aero glassmorphism.
- **Start menu = command palette**: Ctrl+K opens, ESC closes, arrows + Enter navigate; searches apps, projects and actions.
- **Notification center** with achievements and certifications.
- **Right-click desktop** context menu with genuinely useful actions.
- **Desktop icons**: double-click (or Enter) to open.

## The applications

| App | Inspired by |
|---|---|
| Welcome | OS out-of-box experience, typing-cursor intro |
| About Me | Windows Settings profile page |
| Projects | File Explorer — sidebar categories, search, list, preview panel; double-click opens a case study; pin projects to the taskbar for the session |
| Case studies | Code editor — tabbed overview / problem / process / results / gallery |
| Skills Monitor | Task Manager — utilization bars plus live sparkline graphs |
| Experience | Timeline |
| Notes | Notepad with a tiny syntax highlighter for code posts |
| Resume | PDF-viewer chrome around a white "page" (link a real PDF at `public/resume.pdf`) |
| Contact | Mail compose window |

## Design tokens

Desk `#090909` · Glass `rgba(255,255,255,0.08)` · Accent `#0078D4` · Purple `#8B5CF6` · Success `#00C853`. Type: Geist → Inter → Segoe UI Variable fallback chain. Dark by default; light theme via the taskbar toggle (CSS variables on `html.light`).

## Performance & SEO

- One static route; the heavier apps are code-split with `next/dynamic` and load only when their window opens. First Load JS ≈ 156 kB.
- No React Three Fiber or GSAP — the wallpaper (modern Bliss: gradient hills, drifting orbs, mouse-reactive light) is cheap SVG/CSS, which protects the Lighthouse budget.
- Metadata API, Open Graph, Twitter cards, JSON-LD Person, `robots.ts`, `sitemap.ts`, plus a visually-hidden semantic summary so crawlers and no-JS visitors still get real content.
- Accessibility: keyboard shortcuts, focus-visible rings, aria roles and labels on windows, menus and taskbar, and `prefers-reduced-motion` respected everywhere (boot skipped, drag and animation disabled).

## Before deploying

Replace `public/resume.pdf` and the photo placeholder in `AboutApp`, add `public/og.png` (1200×630), update the links in `lib/site.ts`, and wire the contact form's `onSubmit` to your provider (Resend, Formspree, or an API route).
