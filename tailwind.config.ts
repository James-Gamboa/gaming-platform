import type { Config } from "tailwindcss";

const config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "var(--color-brand-primary)",
          accent: "var(--color-brand-accent)",
          deep: "var(--color-brand-deep)",
        },
        surface: {
          DEFAULT: "var(--color-background-surface)",
          warm: "var(--color-background-surface-warm)",
          elevated: "var(--color-surface-elevated)",
          footer: "var(--color-surface-footer)",
          glass: "var(--color-surface-glass)",
        },
        text: {
          primary: "var(--color-text-primary)",
          muted: "var(--color-text-muted)",
          accent: "var(--color-text-accent)",
          inverse: "var(--color-text-inverse)",
        },
        border: {
          DEFAULT: "var(--color-border)",
          subtle: "var(--color-border-subtle)",
        },
      },
      fontFamily: {
        sans: ["var(--font-family-sans)"],
        display: ["var(--font-family-display)"],
        mono: ["var(--font-family-mono)"],
      },
      fontSize: {
        xs: ["var(--font-size-xs)", { lineHeight: "var(--line-height-tight)" }],
        sm: ["var(--font-size-sm)", { lineHeight: "var(--line-height-ui)" }],
        base: [
          "var(--font-size-base)",
          { lineHeight: "var(--line-height-tight)" },
        ],
        md: ["var(--font-size-md)", { lineHeight: "var(--line-height-tight)" }],
        lg: ["var(--font-size-lg)", { lineHeight: "var(--line-height-hero)" }],
        xl: ["var(--font-size-xl)", { lineHeight: "var(--line-height-ui)" }],
        "2xl": [
          "var(--font-size-2xl)",
          { lineHeight: "var(--line-height-ui)" },
        ],
        "3xl": [
          "var(--font-size-3xl)",
          { lineHeight: "var(--line-height-ui)" },
        ],
        "4xl": [
          "var(--font-size-4xl)",
          { lineHeight: "var(--line-height-ui)" },
        ],
        hero: [
          "var(--font-size-hero)",
          { lineHeight: "var(--line-height-hero)" },
        ],
        display: [
          "var(--font-size-display)",
          { lineHeight: "var(--line-height-snug)" },
        ],
      },
      fontWeight: {
        light: "var(--font-weight-light)",
        normal: "var(--font-weight-regular)",
        medium: "var(--font-weight-medium)",
        semibold: "var(--font-weight-semibold)",
        bold: "var(--font-weight-bold)",
        extrabold: "var(--font-weight-extrabold)",
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
      },
      boxShadow: {
        card: "var(--shadow-card)",
      },
      spacing: {
        "nav-gap": "var(--spacing-nav-gap)",
      },
    },
  },
  plugins: [],
} satisfies Config;

export default config;
