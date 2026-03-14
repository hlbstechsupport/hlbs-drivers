import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0A192F",
          light: "#112240",
          dark: "#020C1B",
        },
        cyan: {
          DEFAULT: "#64FFDA",
          dark: "#00C9A7",
          light: "#A8FFF0",
        },
        saffron: {
          DEFAULT: "#FF6B35",
          light: "#FF8C42",
          dark: "#E85D2C",
        },
        slate: {
          DEFAULT: "#8892B0",
          light: "#A8B2D1",
          lighter: "#CCD6F6",
        },
        offwhite: "#F8F9FA",
        // Readable text colors for light backgrounds (WCAG 2.1 compliant)
        prose: {
          DEFAULT: "#1A1A1A",
          secondary: "#333333",
          muted: "#555555",
        },
      },
      fontFamily: {
        heading: ["Inter", "Poppins", "sans-serif"],
        body: ["Inter", "Open Sans", "sans-serif"],
        mono: ["JetBrains Mono", "Roboto Mono", "monospace"],
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 8s ease-in-out infinite",
        "float-delayed": "floatDelayed 7s ease-in-out infinite",
        "fade-in-up": "fadeInUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "slide-in-right": "slideInRight 0.5s ease-out forwards",
        "slide-in-left": "slideInLeft 0.5s ease-out forwards",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
        "marquee-reverse": "marqueeReverse 40s linear infinite",
        "count-up": "countUp 2s ease-out forwards",
        shimmer: "shimmer 2.5s linear infinite",
        "scale-in": "scaleIn 0.5s ease-out forwards",
        "spin-slow": "spin 20s linear infinite",
        "gradient-shift": "gradientShift 8s ease-in-out infinite",
        "border-glow": "borderGlow 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        floatDelayed: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "33%": { transform: "translateY(-15px) rotate(2deg)" },
          "66%": { transform: "translateY(10px) rotate(-1deg)" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideInLeft: {
          "0%": { opacity: "0", transform: "translateX(-30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(100, 255, 218, 0.1)" },
          "50%": { boxShadow: "0 0 40px rgba(100, 255, 218, 0.3)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        marqueeReverse: {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.9)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        borderGlow: {
          "0%, 100%": {
            borderColor: "rgba(100, 255, 218, 0.2)",
            boxShadow: "0 0 15px rgba(100, 255, 218, 0.05)",
          },
          "50%": {
            borderColor: "rgba(100, 255, 218, 0.5)",
            boxShadow: "0 0 25px rgba(100, 255, 218, 0.15)",
          },
        },
      },
      backgroundImage: {
        "hero-gradient": "linear-gradient(135deg, #0A192F 0%, #112240 50%, #0A192F 100%)",
        "accent-gradient": "linear-gradient(135deg, #64FFDA 0%, #00C9A7 100%)",
        "cta-gradient": "linear-gradient(135deg, #FF6B35 0%, #FF8C42 100%)",
        "card-gradient": "linear-gradient(135deg, rgba(17, 34, 64, 0.8) 0%, rgba(10, 25, 47, 0.9) 100%)",
        "mesh-gradient": "radial-gradient(at 40% 20%, rgba(100, 255, 218, 0.08) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(255, 107, 53, 0.06) 0px, transparent 50%), radial-gradient(at 0% 50%, rgba(100, 255, 218, 0.05) 0px, transparent 50%)",
        "glass-gradient": "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.02) 100%)",
      },
      boxShadow: {
        glow: "0 0 20px rgba(100, 255, 218, 0.15)",
        "glow-lg": "0 0 40px rgba(100, 255, 218, 0.2)",
        "glow-saffron": "0 0 20px rgba(255, 107, 53, 0.15)",
        "card-hover": "0 20px 60px rgba(0,0,0,0.12)",
        premium: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
      },
    },
  },
  plugins: [],
};
export default config;
