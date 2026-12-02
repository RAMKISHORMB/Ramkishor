import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./constants/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        glancyr: ["var(--font-glancyr)", "sans-serif"],
        glancyr700: ["var(--font-glancyr700)", "sans-serif"],
        spaceGrotesk: ["var(--font-spaceGrotesk)"],
      },
      fontWeight: {
        light: "100",
        regular: "400",
        bold: "900",
      },
      boxShadow: {
        "custom-all": "0 3px 13px 0px #00000020",
        "navy-glow": "0 0 40px -15px rgba(56, 189, 248, 0.25)",
      },
      colors: {
        "navy-950": "#070B14",
        "navy-900": "#0B1120",
        "navy-850": "#0F172A",
        "navy-800": "#151F32",
        "electric-blue": "#3B82F6",
        "electric-cyan": "#06B6D4",
        "dark-1": "#070B14",
        "dark-2": "#94A3B8",
        "dark-3": "#1E293B",
        "dark-4": "#0F172A",
        "dark-5": "#CBD5E1",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      animation: {
        ripple: "ripple var(--duration,3s) ease calc(var(--i, 0)*.2s) infinite",
        "spin-slow": "spin 4s linear infinite",
      },
      keyframes: {
        ripple: {
          "0%, 100%": {
            transform: "translate(-50%, -50%) scale(1)",
          },
          "50%": {
            transform: "translate(-50%, -50%) scale(0.92)",
          },
        },
      },
    },
  },
  plugins: [tailwindcssAnimate],
};
export default config;
