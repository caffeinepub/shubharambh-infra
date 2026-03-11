/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Bricolage Grotesque", "system-ui", "sans-serif"],
        body: ["General Sans", "system-ui", "sans-serif"],
      },
      colors: {
        // Deep navy/slate primary
        navy: {
          50:  "oklch(0.97 0.006 255)",
          100: "oklch(0.93 0.015 255)",
          200: "oklch(0.84 0.03 255)",
          300: "oklch(0.70 0.06 255)",
          400: "oklch(0.55 0.09 255)",
          500: "oklch(0.40 0.10 255)",
          600: "oklch(0.32 0.09 255)",
          700: "oklch(0.25 0.07 255)",
          800: "oklch(0.18 0.05 255)",
          900: "oklch(0.13 0.03 255)",
        },
        // Warm amber/gold accent
        amber: {
          50:  "oklch(0.98 0.015 80)",
          100: "oklch(0.95 0.04 80)",
          200: "oklch(0.90 0.08 78)",
          300: "oklch(0.82 0.12 76)",
          400: "oklch(0.75 0.15 74)",
          500: "oklch(0.68 0.17 72)",
          600: "oklch(0.60 0.16 70)",
          700: "oklch(0.50 0.13 68)",
        },
        // Warm stone neutrals
        stone: {
          50:  "oklch(0.98 0.004 65)",
          100: "oklch(0.96 0.008 65)",
          200: "oklch(0.90 0.012 65)",
          300: "oklch(0.80 0.016 65)",
          400: "oklch(0.65 0.018 65)",
          500: "oklch(0.52 0.018 65)",
          600: "oklch(0.42 0.018 65)",
          700: "oklch(0.32 0.016 65)",
          800: "oklch(0.22 0.014 65)",
          900: "oklch(0.14 0.012 65)",
        },
        border: "oklch(var(--border))",
        input: "oklch(var(--input))",
        ring: "oklch(var(--ring))",
        background: "oklch(var(--background))",
        foreground: "oklch(var(--foreground))",
        primary: {
          DEFAULT: "oklch(var(--primary))",
          foreground: "oklch(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "oklch(var(--secondary))",
          foreground: "oklch(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "oklch(var(--destructive))",
          foreground: "oklch(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "oklch(var(--muted))",
          foreground: "oklch(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "oklch(var(--accent))",
          foreground: "oklch(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "oklch(var(--popover))",
          foreground: "oklch(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "oklch(var(--card))",
          foreground: "oklch(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "oklch(var(--sidebar))",
          foreground: "oklch(var(--sidebar-foreground))",
          primary: "oklch(var(--sidebar-primary))",
          "primary-foreground": "oklch(var(--sidebar-primary-foreground))",
          accent: "oklch(var(--sidebar-accent))",
          "accent-foreground": "oklch(var(--sidebar-accent-foreground))",
          border: "oklch(var(--sidebar-border))",
          ring: "oklch(var(--sidebar-ring))",
        },
      },
      boxShadow: {
        card: "0 2px 12px oklch(0.14 0.012 65 / 0.08)",
        "card-hover": "0 8px 32px oklch(0.14 0.012 65 / 0.14)",
        glow: "0 0 30px oklch(0.68 0.17 72 / 0.25)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
