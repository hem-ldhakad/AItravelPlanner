module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        navy: "#0a1f44",
        sky: "#87ceeb",
        gradientStart: "#0a1f44",
        gradientEnd: "#1e3a8a",
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui"],
        serif: ["ui-serif", "Georgia"],
        mono: ["ui-monospace", "SFMono-Regular"]
      },
      boxShadow: {
        subtle: "0 4px 6px rgba(0,0,0,0.1)"
      }
    }
  },
  plugins: []
};