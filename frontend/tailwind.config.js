/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Reem Kufi", "Tajawal", "ui-serif", "system-ui", "sans-serif"],
        body: ["Tajawal", "Reem Kufi", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Fraunces", "Reem Kufi", "ui-serif", "serif"],
        mono: ["JetBrains Mono", "ui-monospace", "Menlo", "monospace"],
        han: ['"Noto Sans SC"', "WenQuanYi Zen Hei", "PingFang SC", "Microsoft YaHei", "sans-serif"],
      },
      colors: {
        ink: {
          0: "#f6f3ec",
          1: "#ece7dc",
          2: "#d9d2c2",
          3: "#8a8a92",
          4: "#5b5b62",
          6: "#2a2a2e",
          7: "#1c1c1f",
          8: "#131315",
          9: "#0b0b0c",
        },
        accent: {
          DEFAULT: "#d1ff3a",
          ink: "#0b0b0c",
        },
        brick: "#c44a2a",
        sky: "#8cb8ff",
      },
      keyframes: {
        scrollDot: {
          "0%": { transform: "translateY(0)", opacity: 0 },
          "30%": { opacity: 1 },
          "70%": { opacity: 1 },
          "100%": { transform: "translateY(14px)", opacity: 0 },
        },
        shine: {
          from: { backgroundPosition: "200% 0" },
          to: { backgroundPosition: "-200% 0" },
        },
        blinkDot: {
          "0%,80%,100%": { opacity: 0.2, transform: "translateY(0)" },
          "40%": { opacity: 1, transform: "translateY(-2px)" },
        },
      },
      animation: {
        "scroll-dot": "scrollDot 1.6s ease-in-out infinite",
        shine: "shine 6s linear infinite",
        "blink-dot": "blinkDot 1.2s infinite ease-in-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
