/** @type {import('tailwindcss').Config} */

// Colours are CSS variables so the light/dark themes can swap the whole
// palette at once (see the :root blocks in src/index.css). Roles, not shades:
// `white` is the card surface, `ink` is the strong surface and heading text,
// and the slate steps run from faint border to body text.
const themed = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

module.exports = {
  content: ["./src/**/*.{js,jsx}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        white: themed("white"),
        ink: themed("ink"),
        sand: themed("sand"),
        accent: { DEFAULT: themed("accent"), dark: themed("accent-dark"), soft: themed("accent-soft") },
        slate: {
          100: themed("slate-100"),
          200: themed("slate-200"),
          300: themed("slate-300"),
          500: themed("slate-500"),
          600: themed("slate-600"),
          700: themed("slate-700"),
          800: themed("slate-800"),
        },
      },
      fontFamily: {
        sans: ['"Inter"', "ui-sans-serif", "system-ui", "-apple-system", '"Segoe UI"', "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};
