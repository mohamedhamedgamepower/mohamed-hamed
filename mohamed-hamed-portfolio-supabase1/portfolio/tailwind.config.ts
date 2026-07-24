import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#05070d",
          900: "#0a0e1a",
          850: "#0d1220",
          800: "#121829",
          700: "#1a2338",
          600: "#232f4d"
        },
        indigo: {
          500: "#6366f1",
          400: "#818cf8"
        },
        violet: {
          500: "#8b5cf6",
          400: "#a78bfa"
        },
        cyan: {
          400: "#22d3ee",
          300: "#67e8f9"
        },
        slate: {
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b"
        }
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"]
      },
      backgroundImage: {
        "grid-glow": "radial-gradient(circle at 50% 0%, rgba(99,102,241,0.15), transparent 60%)",
        "aurora": "linear-gradient(115deg, #6366f1 0%, #8b5cf6 45%, #22d3ee 100%)"
      },
      animation: {
        "float-slow": "float 8s ease-in-out infinite",
        "float-slower": "float 12s ease-in-out infinite",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
        "gradient-x": "gradientX 6s ease infinite",
        "marquee": "marquee 30s linear infinite"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-16px)" }
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" }
        },
        gradientX: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" }
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" }
        }
      }
    }
  },
  plugins: []
};

export default config;
