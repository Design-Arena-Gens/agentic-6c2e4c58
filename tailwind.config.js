/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/features/**/*.{js,ts,jsx,tsx}",
    "./src/lib/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        peach: {
          50: "#fff4f0",
          100: "#ffe7df",
          200: "#ffcaba",
          300: "#ffa28a",
          400: "#ff7a5a",
          500: "#ff5c3a",
          600: "#e24525",
          700: "#bb3220",
          800: "#92281f",
          900: "#77221d"
        },
        teal: {
          50: "#ebf8f8",
          100: "#c9eeed",
          200: "#91dcd8",
          300: "#59c9c2",
          400: "#30afa7",
          500: "#15968d",
          600: "#0f756d",
          700: "#0c5b55",
          800: "#0a4743",
          900: "#083a36"
        }
      },
      fontFamily: {
        display: ["'Poppins'", "var(--font-poppins)", "sans-serif"],
        body: ["'Inter'", "var(--font-inter)", "sans-serif"]
      },
      boxShadow: {
        glow: "0 10px 30px -12px rgba(255,122,90,0.5)"
      }
    }
  },
  plugins: [],
}
