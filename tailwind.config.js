/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "brand-dark": "#0B0D17",
        "brand-light": "#D0D6F9",
        "brand-white": "#FFFFFF",
      },
      fontFamily: {
        bellefair: ["var(--font-bellefair)"],
        "barlow-condensed": ["var(--font-barlow-condensed)"],
      },
      backgroundImage: {
        "home-desktop": "url('/assets/home/background-home-desktop.jpg')",
        "home-tablet": "url('/assets/home/background-home-tablet.jpg')",
        "home-mobile": "url('/assets/home/background-home-mobile.jpg')",
      },
    },
  },
  plugins: [],
};
