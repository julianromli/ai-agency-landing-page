import type { Config } from "tailwindcss"
import animate from "tailwindcss-animate"

const config = {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: "hsl(var(--primary))",
        "primary-foreground": "hsl(var(--primary-foreground))",
        border: "hsl(var(--border))",
      },
      borderRadius: {
        full: "var(--radius)",
        xl: "1.5rem",
        "2xl": "1.75rem",
        "3xl": "2rem",
      },
      fontFamily: {
        heading: ["'Instrument Serif'", "serif"],
        body: ["'Barlow'", "sans-serif"],
      },
      boxShadow: {
        glow: "0 24px 80px rgba(255, 255, 255, 0.08)",
      },
      backgroundImage: {
        "glass-orb":
          "radial-gradient(circle at top, rgba(255,255,255,0.22), transparent 42%), radial-gradient(circle at bottom left, rgba(255,255,255,0.12), transparent 36%)",
      },
    },
  },
  plugins: [animate],
} satisfies Config

export default config
