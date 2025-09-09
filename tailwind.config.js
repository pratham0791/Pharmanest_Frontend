/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#00796b",   // teal green
        secondary: "#004d40", // dark green
        accent: "#0288d1",    // blue
        danger: "#d32f2f",    // red for alerts
        light: "#f5f5f5",     // light background
      },
      fontFamily: {
        sans: ["Poppins", "sans-serif"],
      },
    },
  },
  plugins: [],
}
