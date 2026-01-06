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
                background: "var(--background)",
                foreground: "var(--foreground)",
                accent: "#000000",
            },
            fontFamily: {
                heading: ["var(--font-oswald)"],
                sans: ["var(--font-inter)"],
                script: ["var(--font-script)"],
            },
        },
    },
    plugins: [],
};
export default config;
