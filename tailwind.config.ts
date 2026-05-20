import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,js,jsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Basalt / fire-blackened stone
        bg:        "#0b0a08",
        "bg-2":    "#100e0b",
        surface:   "#16130f",
        "surface-2": "#211c16",
        line:      "#2a241d",
        "line-2":  "#3c342a",
        // Bone / ash text
        text:      "#ece4d5",
        "text-2":  "#d6cbb6",
        muted:     "#9c917d",
        dim:       "#675d4d",
        // Material accents — the first technologies
        ember:     "#d97a34",   // fire / ochre flame
        "ember-2": "#f0a05a",
        flint:     "#7d8ca3",   // struck stone, blue-grey
        "flint-2": "#a3b0c4",
        bronze:    "#b8915a",   // smelted metal
        "bronze-2":"#d8b585",
        oxide:     "#b5443a",   // cave-pigment red
        "oxide-2": "#d56b5e",
        clay:      "#c08552",   // fired earth
        sage:      "#94a884",   // the cultivated field
        // Per-aspect accents
        "aspect-biological":     "#94a884",
        "aspect-material":       "#d97a34",
        "aspect-cognitive":      "#7d8ca3",
        "aspect-mythic":         "#b5443a",
        "aspect-philosophical":  "#c9a55f",
        "aspect-combinatorial":  "#a3b0c4",
        "aspect-economic":       "#c08552",
        "aspect-cosmic":         "#b89dd6",
      },
      fontFamily: {
        // Carved, characterful display
        monumental: ['"Fraunces"', "Georgia", "serif"],
        display: ['"Fraunces"', '"Noto Serif SC"', "Georgia", "serif"],
        body:    ['"Hanken Grotesk"', '"Noto Sans SC"', "system-ui", "sans-serif"],
        mono:    ['"Space Mono"', '"JetBrains Mono"', "Menlo", "monospace"],
        zhDisplay: ['"Noto Serif SC"', "Georgia", "serif"],
        zh:        ['"Noto Sans SC"', '"Noto Serif SC"', "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.024em",
        monumental: "0.01em",
      },
      animation: {
        "pulse-soft": "pulseSoft 4s ease-in-out infinite",
        "ember-rise":  "emberRise 9s ease-in infinite",
        "flicker":     "flicker 5s ease-in-out infinite",
        "drift-slow": "drift 60s linear infinite",
      },
      keyframes: {
        pulseSoft: { "0%, 100%": { opacity: ".45" }, "50%": { opacity: "1" } },
        flicker:   { "0%, 100%": { opacity: ".82" }, "45%": { opacity: "1" }, "70%": { opacity: ".7" } },
        emberRise: { "0%": { transform: "translateY(0) scale(1)", opacity: "0" }, "12%": { opacity: ".9" }, "100%": { transform: "translateY(-220px) scale(.3)", opacity: "0" } },
        drift:     { "0%": { transform: "translate(0,0)" }, "100%": { transform: "translate(-60px,-40px)" } },
      },
    },
  },
  plugins: [],
};
export default config;
