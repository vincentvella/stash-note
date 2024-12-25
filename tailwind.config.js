/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    listStyleType: {
      none: "none",
      disc: "disc",
      circle: "circle",
      decimal: "decimal",
      square: "square",
      roman: "upper-roman",
    },
    extend: {
      fontFamily: {
        hairline: ["SpaceMono-Regular", "100"],
        extralight: ["SpaceMono-Regular", "200"],
        light: ["SpaceMono-Regular", "300"],
        regular: ["SpaceMono-Regular", "400"],
        medium: ["SpaceMono-Regular", "500"],
        semibold: ["SpaceMono-Regular", "600"],
        bold: ["SpaceMono-Bold", "700"],
        extrabold: ["SpaceMono-Bold", "800"],
        black: ["SpaceMono-Bold", "900"],
        code: "Menlo, Consolas, Monaco, monospace",
      },
      colors: {
        primary: "#4630eb",
      },
    },
  },
  plugins: [],
};
