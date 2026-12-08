const primary = {
  50: '#f1effb',
  100: '#e3dff6',
  200: '#cbc5ed',
  300: '#ada3e0',
  400: '#8476d0',
  500: '#5d4bbf',
  600: '#4d3da4',
  700: '#403384',
  800: '#332965',
  900: '#251f47',
  950: '#19152d'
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
