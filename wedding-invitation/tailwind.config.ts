import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        /* 웨딩 테마 컬러 팔레트 */
        "wedding-bg": "var(--color-bg)",
        "wedding-text": "var(--color-text)",
        "wedding-accent": "var(--color-accent)",
        "wedding-accent-2": "var(--color-accent-2)",
        "wedding-border": "var(--color-border)",
      },
      keyframes: {
        /* 아래서 위로 페이드인 */
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        /* Y축 180도 플립 */
        flip: {
          "0%": { transform: "rotateY(0deg)" },
          "100%": { transform: "rotateY(180deg)" },
        },
        /* SVG 체크마크 stroke 그리기 */
        checkmark: {
          "0%": { strokeDashoffset: "100" },
          "100%": { strokeDashoffset: "0" },
        },
        /* 위아래 흔들림 (느린 버전) */
        bounceSlow: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        /* cubic-bezier(0.22, 1, 0.36, 1) — 부드러운 감속 */
        "fade-up": "fadeUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) both",
        flip: "flip 0.5s ease-in-out",
        checkmark: "checkmark 0.8s ease-out forwards",
        "bounce-slow": "bounceSlow 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
