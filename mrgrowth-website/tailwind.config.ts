import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-blue': '#2563EB',
        'light-blue': '#60A5FA',
        'dark-navy': '#0F172A',
        'gray': '#9CA3AF',
        'light-gray': '#E5E7EB',
        'white': '#FFFFFF',
        'black': '#000000',
      },
      fontFamily: {
        heading: ['Inter', 'sans-serif'],
        body: ['"Open Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;