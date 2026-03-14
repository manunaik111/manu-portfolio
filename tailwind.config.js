/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#0A0A0A",
        surface:  "#111111",
        surface2: "#161616",
        "off-white": "#F5F5F5",
        muted:    "#888888",
        cyan:     "#00E5FF",
      },
      fontFamily: {
        serif: ["'Playfair Display'", "Georgia", "serif"],
        sans:  ["'DM Sans'", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-up":    "fadeUp 0.8s cubic-bezier(0.22,1,0.36,1) both",
        "fade-in":    "fadeIn 0.6s ease both",
        "eq":         "eq 1s ease-in-out infinite alternate",
        "pulse-cyan": "pulseCyan 2.5s ease-in-out infinite",
        "float":      "float 4s ease-in-out infinite",
        "scanline":   "scanline 8s linear infinite",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(28px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to:   { opacity: "1" },
        },
        eq: {
          from: { height: "4px" },
          to:   { height: "16px" },
        },
        pulseCyan: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(0,229,255,0.15)" },
          "50%":       { boxShadow: "0 0 0 8px rgba(0,229,255,0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":       { transform: "translateY(-6px)" },
        },
        scanline: {
          "0%":   { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "88": "22rem",
      },
      letterSpacing: {
        widest2: "0.25em",
        widest3: "0.3em",
      },
      borderColor: {
        subtle: "rgba(255,255,255,0.06)",
      },
    },
  },
  plugins: [],
};
