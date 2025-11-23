import type { Config } from "tailwindcss";

const config: Config = {
    content: [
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
                vesotel: {
                    DEFAULT: "#E63946", // Rojo provisional, cámbialo si tienes el exacto
                    dark: "#1A1A1A",    // Gris oscuro
                    light: "#F5F5F5",   // Blanco roto / Gris muy claro
                    gray: "#A3A3A3",    // Gris medio
                },
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-conic":
                    "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
            },
        },
    },
    plugins: [],
};
export default config;
