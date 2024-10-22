/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    screens: {
      sm: "640px",

      md: "768px",

      lg: "1024px",

      xl: "1280px",
      xl1: "1380",
      "2xl": "1536px",
      "3xl": "1836px",
    },
    extend: {
      backgroundImage: {
        "custom-gradient":
          "linear-gradient(to bottom, rgba(0, 0, 0, 0.1) 0%, rgba(0, 0, 0, 0.5) 50%, rgba(0, 0, 0, 1) 100% )",

        "custom-gradient2":
          "linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 10) 100%)",

        "custom-gradient3":
          "linear-gradient(to bottom, rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.8) 50%, rgba(0, 0, 0, 1) 100% )",
      },
    },
  },
  plugins: [],
};
