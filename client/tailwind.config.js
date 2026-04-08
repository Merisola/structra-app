/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Fixed: single slash between src and the wildcard
  ],
  theme: {
    extend: {
      // This is where we will eventually add our 'Structra' brand colors
      colors: {
        architect: {
          dark: "#0f172a",
          accent: "#38bdf8",
        },
      },
    },
  },
  plugins: [],
};
