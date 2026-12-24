/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  // Touch screens keep :hover on after a tap, so hover styles are for mice only.
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      // The values live in src/app/globals.css, with a day and a night set.
      colors: {
        sky: 'var(--sky)',
        paper: 'var(--paper)',
        ink: 'var(--ink)',
        soft: 'var(--soft)',
        line: 'var(--line)',
        accent: 'var(--accent)',
        coal: 'var(--coal)',
      },
      fontFamily: {
        sign: ['var(--font-sign)', 'Arial Black', 'sans-serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
