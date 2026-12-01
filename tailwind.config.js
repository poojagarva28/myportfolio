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
        rise: { from: { opacity: "0", transform: "translateY(20px)" } },
        /* the original site's landing animations (AOS fade-right, flip-right, zoom-in) */
        "fade-right": { from: { opacity: "0", transform: "translate3d(-100px,0,0)" } },
        "flip-right": {
          from: { transform: "perspective(2500px) rotateY(100deg)" },
          to: { transform: "perspective(2500px) rotateY(0)" },
        },
        "zoom-in": { from: { opacity: "0", transform: "scale(.6)" } },
        "fade-in": { from: { opacity: "0" } },
        /* the vertical line beside the name */
        "line-down": {
          from: { top: "-12px", height: "0" },
          to: { top: "0", height: "120px" },
        },
        /* the About frame's spinning corner squares (tablet and desktop) */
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
        "rise-fast": "rise .45s ease both",
        "fade-right": "fade-right 2s ease both",
        "fade-right-late": "fade-right 2s ease 1s both",
        "flip-right": "flip-right 2s ease both",
        "zoom-in": "zoom-in 2s ease both",
        "fade-in": "fade-in 2s ease both",
        "line-down": "line-down 2s linear both",
        wobble: "wobble 3s ease infinite",
        scrollshot: "scrollshot 8s linear forwards",
      },
    },
  },
  plugins: [],
};
