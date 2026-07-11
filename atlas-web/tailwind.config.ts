import type { Config } from "tailwindcss";

/**
 * Tailwind is configured to consume the Atlas design-system tokens defined as
 * CSS variables in app/globals.css. Components reference *semantic* utilities
 * (bg-surface, text-ink, bg-action) — never raw hex — so light/dark theming is
 * a variable remap, not a component change. Mirrors design/00-README.md.
 */
const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.5rem", lg: "3rem" },
      screens: { "2xl": "1200px" },
    },
    extend: {
      colors: {
        surface: {
          DEFAULT: "var(--surface-base)",
          subtle: "var(--surface-subtle)",
          raised: "var(--surface-raised)",
          sunken: "var(--surface-sunken)",
          inverse: "var(--surface-inverse)",
        },
        ink: {
          DEFAULT: "var(--text-primary)",
          secondary: "var(--text-secondary)",
          muted: "var(--text-muted)",
          on: "var(--text-on-action)",
          link: "var(--text-link)",
          inverse: "var(--text-inverse)",
        },
        action: {
          DEFAULT: "var(--action-primary)",
          hover: "var(--action-primary-hover)",
          press: "var(--action-primary-press)",
        },
        line: {
          subtle: "var(--border-subtle)",
          DEFAULT: "var(--border-default)",
          strong: "var(--border-strong)",
        },
        brand: {
          50: "var(--brand-50)",
          100: "var(--brand-100)",
          200: "var(--brand-200)",
          300: "var(--brand-300)",
          400: "var(--brand-400)",
          500: "var(--brand-500)",
          600: "var(--brand-600)",
          700: "var(--brand-700)",
          800: "var(--brand-800)",
          900: "var(--brand-900)",
          950: "var(--brand-950)",
        },
        success: {
          DEFAULT: "var(--feedback-success)",
          soft: "var(--feedback-success-soft)",
        },
        warning: {
          DEFAULT: "var(--feedback-warning)",
          soft: "var(--feedback-warning-soft)",
        },
        danger: {
          DEFAULT: "var(--feedback-error)",
          soft: "var(--feedback-error-soft)",
        },
      },
      borderColor: { DEFAULT: "var(--border-default)" },
      ringColor: { DEFAULT: "var(--focus-ring)" },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        // token: [size, { lineHeight, letterSpacing }]
        overline: ["0.75rem", { lineHeight: "1rem", letterSpacing: "0.08em" }],
        caption: ["0.8125rem", { lineHeight: "1.125rem" }],
        "body-sm": ["0.875rem", { lineHeight: "1.375rem" }],
        "body-md": ["1rem", { lineHeight: "1.625rem" }],
        "body-lg": ["1.125rem", { lineHeight: "1.875rem" }],
        "heading-4": ["1.25rem", { lineHeight: "1.75rem", letterSpacing: "0" }],
        "heading-3": ["1.5rem", { lineHeight: "2rem", letterSpacing: "-0.005em" }],
        "heading-2": ["2rem", { lineHeight: "2.5rem", letterSpacing: "-0.01em" }],
        "heading-1": ["2.5rem", { lineHeight: "2.875rem", letterSpacing: "-0.015em" }],
        "display-lg": ["3rem", { lineHeight: "3.25rem", letterSpacing: "-0.02em" }],
        "display-xl": ["3.75rem", { lineHeight: "4rem", letterSpacing: "-0.02em" }],
        "metric-sm": ["1.5rem", { lineHeight: "1.75rem", letterSpacing: "-0.01em" }],
        "metric-lg": ["2.5rem", { lineHeight: "2.625rem", letterSpacing: "-0.02em" }],
        "metric-xl": ["3.5rem", { lineHeight: "3.625rem", letterSpacing: "-0.02em" }],
      },
      spacing: {
        // 4px base scale (extends default; keeps named steps from the design system)
        "18": "4.5rem",
        "22": "5.5rem",
      },
      borderRadius: {
        sm: "4px",
        md: "8px",
        lg: "12px",
        xl: "16px",
      },
      boxShadow: {
        "elevation-1":
          "0 1px 2px rgba(16,24,40,.06), 0 1px 3px rgba(16,24,40,.10)",
        "elevation-2":
          "0 4px 8px rgba(16,24,40,.06), 0 2px 4px rgba(16,24,40,.08)",
        "elevation-3":
          "0 12px 24px rgba(16,24,40,.10), 0 4px 8px rgba(16,24,40,.06)",
        "elevation-4": "0 24px 48px rgba(16,24,40,.14)",
      },
      maxWidth: {
        narrow: "720px",
        content: "1200px",
        wide: "1320px",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.16, 1, 0.3, 1)",
        "in-out": "cubic-bezier(0.65, 0, 0.35, 1)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 250ms cubic-bezier(0.65,0,0.35,1)",
        "accordion-up": "accordion-up 250ms cubic-bezier(0.65,0,0.35,1)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
