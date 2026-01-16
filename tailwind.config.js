/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"]
      },
      colors: {
        navy: "#0b1b3a",
        accent: "#f97316"
      },
      backgroundImage: {
        "hero-gradient": "radial-gradient(circle at top, rgba(59,130,246,0.15), transparent 55%), radial-gradient(circle at 20% 20%, rgba(14,165,233,0.18), transparent 45%)"
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" }
        }
      },
      animation: {
        marquee: "marquee 18s linear infinite"
      }
    }
  },
  plugins: []
};
