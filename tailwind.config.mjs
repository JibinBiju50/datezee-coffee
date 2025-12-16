/** @type {import('tailwindcss').Config} */
const defaultTheme = require("tailwindcss/defaultTheme");

export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // The dark brown from the "Dates Seed" text
        brand: {
          dark: '#2D1B15',  // Deep coffee brown for headings
          DEFAULT: '#5D4037', // Medium brown for UI elements
          light: '#8D6E63',   // Lighter brown for hover states
        },
        // The green from the "0% Caffeine" icons
        accent: {
          green: '#688F4E',
        },
        // The greyish-blue from the mountains at the bottom
        mountain: '#455A64',
        // A soft off-white for the page background (better than harsh white)
        cream: '#F9F7F2', 
      },
      fontFamily: {
        // We will use Playfair for headings to match the "Datezee" vibes
        serif: ['"Playfair Display"', ...defaultTheme.fontFamily.serif],
        // We will use Poppins for readable body text
        sans: ['"Poppins"', ...defaultTheme.fontFamily.sans],
      }
    },
  },
  plugins: [],
}