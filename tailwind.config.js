/** @type {import('tailwindcss').Config} */
// eslint-disabled-next-line
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    fontFamily: {
      sans: "Roboto Mono,monospace",
    },
    extend: {
      colors: {
        pizza: "#123456",
      },
    },

    // extend: {
    //   colors: {
    //     primary: "#1E40AF",
    //     secondary: "#64748B",
    //   },
    //   // fontFamily: {
    //   //   sans: ["Inter", "sans-serif"],
    //   // },
    // },
  },
  // plugins: [require("@tailwindcss/forms"), require("@tailwindcss/typography")],
};
