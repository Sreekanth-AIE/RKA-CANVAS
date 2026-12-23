import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: { "2xl": "1400px" },
    },
    extend: {
      // The values are in src/index.css, once for light and once for dark mode.
      colors: {
        border: "hsl(var(--border))",
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        arch: {
          background: "hsl(var(--arch-background))",
          lines: "hsl(var(--arch-lines))",
          dark: "hsl(var(--arch-dark))",
          medium: "hsl(var(--arch-medium))",
          light: "hsl(var(--arch-light))",
          accent: "hsl(var(--arch-accent))",
        },
      },
      scale: { 102: "1.02", 103: "1.03" },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: { "fade-in": "fade-in 0.5s ease-out" },
    },
  },
} satisfies Config;
