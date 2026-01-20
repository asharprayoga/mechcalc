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
                primary: {
                    50: "#e6fff9",
                    100: "#b3ffec",
                    200: "#80ffdf",
                    300: "#4dffd2",
                    400: "#1affc5",
                    500: "#00ffc8",
                    600: "#00cc9f",
                    700: "#009977",
                    800: "#00664f",
                    900: "#003328",
                },
                dark: {
                    50: "#f5f5f7",
                    100: "#e5e5e9",
                    200: "#ccccda",
                    300: "#9999b3",
                    400: "#66668c",
                    500: "#3d3d66",
                    600: "#2a2a4d",
                    700: "#1a1a2e",
                    800: "#0f0f1a",
                    900: "#0a0a0f",
                },
            },
            fontFamily: {
                sans: ["Inter", "system-ui", "sans-serif"],
                display: ["Outfit", "Inter", "sans-serif"],
            },
            animation: {
                "float": "float 6s ease-in-out infinite",
                "glow": "glow 2s ease-in-out infinite alternate",
                "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
                "orbit": "orbit 20s linear infinite",
            },
            keyframes: {
                float: {
                    "0%, 100%": { transform: "translateY(0px)" },
                    "50%": { transform: "translateY(-20px)" },
                },
                glow: {
                    "0%": { boxShadow: "0 0 20px rgba(0, 255, 200, 0.3)" },
                    "100%": { boxShadow: "0 0 40px rgba(0, 255, 200, 0.6)" },
                },
                orbit: {
                    "0%": { transform: "rotate(0deg) translateX(100px) rotate(0deg)" },
                    "100%": { transform: "rotate(360deg) translateX(100px) rotate(-360deg)" },
                },
            },
            backdropBlur: {
                xs: "2px",
            },
        },
    },
    plugins: [],
};

export default config;
