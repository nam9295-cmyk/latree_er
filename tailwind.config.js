/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#5D534A", // Warm charcoal/brown
        secondary: "#8C7851", // Muted gold/bronze
        accent: "#A68966", // Warm taupe
        background: "#FAF9F6", // Off-white
        surface: "#FDFDFB", // Pure warm white
        "surface-container": "#F5F2ED", // Light beige
        "on-surface": "#2D2926", // Dark brown/black
        "on-surface-variant": "#6B635E", // Muted text
        "outline-variant": "#E5E1DA", // Soft border
      },
      fontFamily: {
        headline: ["'Plus Jakarta Sans'", "sans-serif"],
        body: ["'Plus Jakarta Sans'", "sans-serif"],
        serif: ["'Libre Baskerville'", "serif"],
      },
      borderRadius: {
        DEFAULT: "0.125rem",
        lg: "0.25rem",
        xl: "0.5rem",
        full: "9999px",
      },
    },
  },
  plugins: [],
}
