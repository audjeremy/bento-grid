export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      lineHeight: {
        tighter: '0.9',   // 👈 interligne plus serré que none
        supertight: '0.85', // si tu veux encore plus extrême
      },
      fontFamily: {
        sans: ["DM Sans", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        brandPurple: {
          100: "#E0D7FF", // hsl(255,100%,90%)
          500: "#6A4EC7", // hsl(251,54%,55%)
        },
        brandYellow: {
          100: "#FFF7CC", // hsl(50,100%,90%)
          500: "#F9C22E", // hsl(42,93%,59%)
        },
      },
    },
  },
  plugins: [],
};