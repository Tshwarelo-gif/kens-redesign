/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        asphalt: "#1B1E22",
        asphalt2: "#2A2E33",
        concrete: "#EDEEE9",
        concrete2: "#E2E3DC",
        signyellow: "#F5B700",
        route: "#1D4E89",
        routelight: "#3D6FA8",
        go: "#2E7D4F",
      },
      fontFamily: {
        display: ["Oswald", "sans-serif"],
        body: ["Work Sans", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
