/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#08111f",
        mist: "#f4f7fb",
        aqua: "#6ee7f9",
        coral: "#ff8a65",
        slate: {
          950: "#07111d",
        },
      },
      boxShadow: {
        soft: "0 18px 45px rgba(8, 17, 31, 0.14)",
      },
      backgroundImage: {
        "mesh-light":
          "radial-gradient(circle at top left, rgba(110, 231, 249, 0.45), transparent 38%), radial-gradient(circle at 80% 20%, rgba(255, 138, 101, 0.28), transparent 30%), linear-gradient(135deg, #f4f7fb 0%, #edf3f8 100%)",
        "mesh-dark":
          "radial-gradient(circle at top left, rgba(110, 231, 249, 0.18), transparent 34%), radial-gradient(circle at 80% 20%, rgba(255, 138, 101, 0.16), transparent 28%), linear-gradient(135deg, #07111d 0%, #0b1726 100%)",
      },
      fontFamily: {
        sans: ["Sora", "sans-serif"],
        display: ["Outfit", "sans-serif"],
      },
    },
  },
  plugins: [],
};
