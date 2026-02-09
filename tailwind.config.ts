import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "rgb(var(--background) / <alpha-value>)",
                foreground: "rgb(var(--foreground) / <alpha-value>)",
                artifact: {
                    bg: {
                        primary: "rgb(var(--artifact-bg-primary) / <alpha-value>)",
                        secondary: "rgb(var(--artifact-bg-secondary) / <alpha-value>)",
                    },
                    border: "rgb(var(--artifact-border) / <alpha-value>)",
                    text: {
                        primary: "rgb(var(--artifact-text-primary) / <alpha-value>)",
                        secondary: "rgb(var(--artifact-text-secondary) / <alpha-value>)",
                    },
                    accent: "rgb(var(--artifact-accent) / <alpha-value>)",
                    gold: "rgb(var(--artifact-gold) / <alpha-value>)",
                }
            },
            fontFamily: {
                serif: ["var(--font-playfair-display)", "serif"],
                sans: ["var(--font-inter)", "sans-serif"],
            },
        },
    },
    plugins: [],
};
export default config;
