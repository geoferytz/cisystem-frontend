// Primary shades resolve through CSS variables so the runtime branding
// (per-branch system color) can restyle the whole app without a rebuild.
// Default values live in styles.scss; BrandingService overrides them.
const pv = (shade) => `rgb(var(--p-${shade}) / <alpha-value>)`;
const primary = {
  50: pv(50),
  100: pv(100),
  200: pv(200),
  300: pv(300),
  400: pv(400),
  500: pv(500),
  600: pv(600),
  700: pv(700),
  800: pv(800),
  900: pv(900),
  950: pv(950)
};

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary,
        pink: primary,
        purple: primary,
        slate: {
          50: '#eeedfa',
          100: '#e6e4f6',
          200: '#d9d6ef',
          300: '#bfbbdf',
          400: '#9793bd',
          500: '#716c98',
          600: '#57527f',
          700: '#3f3b65',
          800: '#2a274b',
          900: '#1c1a36',
          950: '#121024'
        }
      }
    }
  },
  plugins: []
};
