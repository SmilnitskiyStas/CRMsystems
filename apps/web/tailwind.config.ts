import type { Config } from "tailwindcss";
import forms from "@tailwindcss/forms";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        app: {
          bg: "#f4f7fb",
          surface: "#ffffff",
          subtle: "#f9fbfd",
          border: "#d9e3ef",
          grid: "rgba(15, 23, 42, 0.04)",
        },
        ink: {
          900: "#0f172a",
          700: "#526277",
          500: "#7b8a9b",
          50: "#f8fafc",
        },
        brand: {
          sidebar: "#0f172a",
          active: "#27b3a7",
          strong: "#179287",
        },
        status: {
          info: "#3b82f6",
          success: "#22c55e",
          warning: "#f59e0b",
          critical: "#ef4444",
          violet: "#8b5cf6",
          rose: "#fb7185",
        },
      },
      boxShadow: {
        soft: "0 2px 10px rgba(15, 23, 42, 0.06)",
        card: "0 12px 36px rgba(15, 23, 42, 0.08)",
      },
      borderRadius: {
        card: "24px",
        control: "14px",
      },
      fontFamily: {
        sans: ["Inter", "Segoe UI", "sans-serif"],
      },
    },
  },
  plugins: [forms],
};

export default config;
