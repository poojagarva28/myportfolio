/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}", "./public/index.html"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Montserrat", "system-ui", "sans-serif"],
      },
      colors: {
        ink: "#212529",
        muted: "#5f6368",
        field: "#1c1c1c",
      },
      spacing: {
        nav: "96px",
      },
      keyframes: {
        zoom: { from: { opacity: "0", transform: "scale(.85)" } },
        rise: { from: { opacity: "0", transform: "translateY(20px)" } },
        grow: { from: { height: "0" } },
        wobble: {
          "0%": { transform: "rotate(0)" },
          "50%": { transform: "rotate(180deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        scrollshot: {
          "0%, 10%": { transform: "translateY(0)" },
          "100%": { transform: "translateY(calc(-100% + 307px))" },
        },
      },
      animation: {
        zoom: "zoom .9s cubic-bezier(.2,.9,.3,1) both",
        rise: "rise .9s .2s cubic-bezier(.2,.9,.3,1) both",
        "rise-fast": "rise .45s ease both",
        grow: "grow 1.6s ease both",
        wobble: "wobble 3s ease infinite",
        scrollshot: "scrollshot 8s linear forwards",
      },
    },
  },
  plugins: [],
};
