import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"],
        display: ["Outfit", "Inter", "ui-sans-serif"],
      },
      colors: {
        ink: "#030406",
        night: "#070b12",
        electric: "#00A3FF",
        cyanGlow: "#41F3FF",
      },
      boxShadow: {
        glow: "0 24px 90px rgba(0, 119, 255, 0.26)",
        softGlow: "0 18px 50px rgba(0, 163, 255, 0.18)",
      },
      backgroundImage: {
        "radial-grid":
          "radial-gradient(circle at 18% 14%, rgba(0, 163, 255, 0.28), transparent 28rem), radial-gradient(circle at 82% 12%, rgba(65, 243, 255, 0.14), transparent 24rem), linear-gradient(180deg, #030406 0%, #07101b 48%, #020305 100%)",
      },
    },
  },
  plugins: [],
} satisfies Config;
