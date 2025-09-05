/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        fern: "#2B6E4A",
        'fern-500': "#2B6E4A",
        'fern-600': "#255E40",
        'fern-700': "#1F4E36",
        'moss-500': "#3B7A57",
        'stone-50': "#F8F7F5",
        brand: {
          DEFAULT: "#2B6E4A",
          600: "#255E40",
        },
        ink: {
          900: "#0F172A",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "ui-sans-serif"],
        serif: ["Playfair Display", "ui-serif"],
      },
      fontSize: {
        xs: ["12px", { lineHeight: "18px" }],
        sm: ["14px", { lineHeight: "20px" }],
        base: ["16px", { lineHeight: "24px" }],
        lg: ["18px", { lineHeight: "28px" }],
        xl: ["20px", { lineHeight: "28px" }],
        '2xl': ["24px", { lineHeight: "32px" }],
        '3xl': ["30px", { lineHeight: "36px" }],
      },
    },
  },
  plugins: [],
  };
