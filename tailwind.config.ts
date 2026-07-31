import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        desk: "#090909",
        glass: "rgba(255,255,255,0.08)",
        accent: { DEFAULT: "#0078D4", soft: "#4DA3E8" },
        violet: "#8B5CF6",
        success: "#00C853",
      },
      fontFamily: {
        sans: [
          "var(--font-geist-sans)",
          "var(--font-inter)",
          "Segoe UI Variable",
          "Segoe UI",
          "sans-serif",
        ],
        mono: ["var(--font-geist-mono)", "Cascadia Code", "Consolas", "monospace"],
      },
      boxShadow: {
        window: "0 24px 60px -12px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.06)",
        "window-light": "0 24px 60px -18px rgba(9,30,66,0.28), 0 0 0 1px rgba(9,30,66,0.06)",
        taskbar: "0 -8px 32px rgba(0,0,0,0.35)",
      },
      backdropBlur: { aero: "24px" },
    },
  },
  plugins: [],
};
export default config;
