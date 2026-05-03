/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cw: {
          bg: "#060a12",
          card: "#0c1220",
          border: "#182035",
          blue: "#2563eb",
          sky: "#0ea5e9",
          green: "#10b981",
          amber: "#f59e0b",
          red: "#ef4444",
          muted: "#64748b",
        },
      },
    },
  },
  plugins: [],
};