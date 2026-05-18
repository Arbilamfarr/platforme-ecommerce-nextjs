import type { Config } from "tailwindcss";

export default {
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
      },
    },
  },
  plugins: [
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    function ({ addUtilities }: { addUtilities: any }) {
      addUtilities(
        {
          ".no-scrollbar": {
            "-ms-overflow-style": "none", // Pour Internet Explorer
            "scrollbar-width": "none", // Pour Firefox
          },
          ".no-scrollbar::-webkit-scrollbar": {
            display: "none", // Pour Webkit (Chrome, Safari)
          },
        },
        ["responsive", "hover"]
      );
    },
  ],
} satisfies Config;
