import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--bg)",
        "background-alt": "var(--bg-alt)",
        foreground: "var(--ink)",
        muted: "var(--muted)",
        border: "var(--border)",
        navy: "var(--navy)",
        "navy-surface": "var(--navy-surface)",
        cobalt: "var(--cobalt)",
        "cobalt-dark": "var(--cobalt-dark)",
        "cobalt-soft": "var(--cobalt-soft)",
        signal: "var(--signal)",
        "signal-navy": "var(--signal-on-navy)",
        "sky-navy": "var(--sky-on-navy)",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
