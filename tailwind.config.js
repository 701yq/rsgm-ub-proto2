/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        rsgm: { teal: "#007C82", tealDark: "#06666B", grayBg: "#F3F5F7" },
      },
      boxShadow: { card: "0 6px 24px rgba(0,0,0,0.08)" },
      borderRadius: { xl2: "1.25rem" },
    },
  },
  plugins: [],
};
