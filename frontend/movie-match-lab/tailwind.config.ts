import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        bangers: ["Bangers", "cursive"],
        nunito: ["Nunito", "sans-serif"],
        marker: ["Permanent Marker", "cursive"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
        // Vibrant palette
        hotPink: "hsl(var(--hot-pink))",
        electricBlue: "hsl(var(--electric-blue))",
        brightYellow: "hsl(var(--bright-yellow))",
        vividOrange: "hsl(var(--vivid-orange))",
        limeGreen: "hsl(var(--lime-green))",
        deepPurple: "hsl(var(--deep-purple))",
        turquoise: "hsl(var(--turquoise))",
        vividRed: "hsl(var(--vivid-red))",
        teal: "hsl(var(--teal))",
        amber: "hsl(var(--amber))",
        // Crayon colors
        crayonRed: "hsl(var(--crayon-red))",
        crayonBlue: "hsl(var(--crayon-blue))",
        crayonYellow: "hsl(var(--crayon-yellow))",
        crayonGreen: "hsl(var(--crayon-green))",
        crayonPurple: "hsl(var(--crayon-purple))",
        crayonOrange: "hsl(var(--crayon-orange))",
        crayonPink: "hsl(var(--crayon-pink))",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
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
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          "0%": { transform: "scale(0.9)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        "bounce-in": {
          "0%": { transform: "translateY(-50px) scale(0.8)", opacity: "0" },
          "60%": { transform: "translateY(10px) scale(1.05)" },
          "100%": { transform: "translateY(0) scale(1)", opacity: "1" },
        },
        "glitch-spawn": {
          "0%": { transform: "scale(0) rotate(-180deg)", opacity: "0", filter: "blur(10px)" },
          "50%": { transform: "scale(1.1) rotate(10deg)", filter: "blur(2px)" },
          "100%": { transform: "scale(1) rotate(0deg)", opacity: "1", filter: "blur(0)" },
        },
        "draw-in": {
          "0%": { strokeDashoffset: "1000", opacity: "0" },
          "100%": { strokeDashoffset: "0", opacity: "1" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.5s ease-out",
        "scale-in": "scale-in 0.3s ease-out",
        "bounce-in": "bounce-in 0.6s ease-out",
        "glitch-spawn": "glitch-spawn 0.8s ease-out",
        "draw-in": "draw-in 1s ease-out forwards",
        wiggle: "wiggle 0.5s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
