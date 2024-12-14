/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        thin: "SpaceMono-Regular",
        light: "SpaceMono-Regular",
        regular: "SpaceMono-Regular",
        system: "SpaceMono-Regular",
        medium: "SpaceMono-Regular",
        bold: "SpaceMono-Bold",
        semibold: "SpaceMono-Bold",
        heavy: "SpaceMono-Bold",
      },
      colors: {
        primary: "#4630eb",
      },
    },
  },
  plugins: [],
};
