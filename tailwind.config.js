/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        serif: ["Instrument Serif", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
      colors: {
        // Midnight Indigo palette
        midnight: {
          50:  "#f0f0ff",
          100: "#e3e3ff",
          200: "#c8c8ff",
          300: "#a3a3ff",
          400: "#7c7cff",
          500: "#6363f5",
          600: "#5252e8",
          700: "#4545cc",
          800: "#3838a6",
          900: "#2d2d82",
          950: "#0f0f1a",
        },
        indigo: {
          50:  "#eef2ff",
          100: "#e0e7ff",
          200: "#c7d2fe",
          300: "#a5b4fc",
          400: "#818cf8",
          500: "#6366f1",
          600: "#4f46e5",
          700: "#4338ca",
          800: "#3730a3",
          900: "#312e81",
          950: "#1e1b4b",
        },
        violet: {
          50:  "#f5f3ff",
          100: "#ede9fe",
          200: "#ddd6fe",
          300: "#c4b5fd",
          400: "#a78bfa",
          500: "#8b5cf6",
          600: "#7c3aed",
          700: "#6d28d9",
          800: "#5b21b6",
          900: "#4c1d95",
          950: "#2e1065",
        },
        // Dark background tones
        dark: {
          50:  "#f8f8fc",
          100: "#ededf8",
          200: "#d5d5ee",
          300: "#b0b0d8",
          400: "#8585be",
          500: "#6666a6",
          600: "#52528e",
          700: "#424274",
          800: "#38385f",
          900: "#1a1a2e",
          950: "#0d0d1a",
        },
        // Surface colors for glassmorphism
        surface: {
          DEFAULT: "rgba(26, 26, 46, 0.8)",
          hover:   "rgba(30, 30, 60, 0.9)",
          border:  "rgba(99, 102, 241, 0.15)",
          glow:    "rgba(99, 102, 241, 0.3)",
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-midnight": "linear-gradient(135deg, #0d0d1a 0%, #1a1a2e 50%, #16213e 100%)",
        "gradient-indigo": "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
        "gradient-glass": "linear-gradient(135deg, rgba(99,102,241,0.1) 0%, rgba(124,58,237,0.05) 100%)",
        "glow-indigo": "radial-gradient(ellipse at center, rgba(99,102,241,0.3) 0%, transparent 70%)",
      },
      boxShadow: {
        "glow-sm": "0 0 10px rgba(99, 102, 241, 0.3)",
        "glow":    "0 0 20px rgba(99, 102, 241, 0.4)",
        "glow-lg": "0 0 40px rgba(99, 102, 241, 0.5)",
        "glass":   "0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255,255,255,0.05)",
        "card":    "0 4px 24px rgba(0, 0, 0, 0.4)",
        "float":   "0 20px 60px rgba(0, 0, 0, 0.5)",
      },
      animation: {
        "fade-in":     "fadeIn 0.3s ease-out",
        "slide-in-left":  "slideInLeft 0.3s ease-out",
        "slide-in-right": "slideInRight 0.3s ease-out",
        "slide-up":    "slideUp 0.3s ease-out",
        "glow-pulse":  "glowPulse 2s ease-in-out infinite",
        "shimmer":     "shimmer 2s linear infinite",
        "float":       "float 3s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideInLeft: {
          "0%":   { transform: "translateX(-20px)", opacity: "0" },
          "100%": { transform: "translateX(0)",     opacity: "1" },
        },
        slideInRight: {
          "0%":   { transform: "translateX(20px)",  opacity: "0" },
          "100%": { transform: "translateX(0)",      opacity: "1" },
        },
        slideUp: {
          "0%":   { transform: "translateY(10px)",  opacity: "0" },
          "100%": { transform: "translateY(0)",      opacity: "1" },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(99,102,241,0.3)" },
          "50%":      { boxShadow: "0 0 40px rgba(99,102,241,0.6)" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition:  "200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%":      { transform: "translateY(-6px)" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};
