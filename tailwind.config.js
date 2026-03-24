/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        umalas: {
          dark: '#1a1924',
          white: '#ffffff',
          gold: {
            light: '#f3e0bf',
            DEFAULT: '#e4cda4',
            dark: '#bd9e6f',
          },
          purple: {
            light: '#af9bde',
            DEFAULT: '#7e75c9',
            dark: '#41297c',
          },
          blue: {
            light: '#9acfe4',
            DEFAULT: '#61a7cf',
            dark: '#2367ae',
          },
          lavender: {
            light: '#bbb2cf',
            DEFAULT: '#8a6ea0',
            dark: '#423a58',
          },
          peach: {
            light: '#f9dab7',
            DEFAULT: '#f5bc7d',
            dark: '#e49f58',
          },
          teal: {
            light: '#a6e0cf',
            DEFAULT: '#63cdb4',
            dark: '#086156',
          },
          gray: {
            50: '#f8f8f8',
            100: '#eaebec',
            500: '#787878',
          },
          red: {
            light: '#ed7163',
            DEFAULT: '#d34436',
            dark: '#73181d',
          },
        },
        brand: {
          bg: '#393e5e',
        },
      },
      fontFamily: {
        montserrat: ['Montserrat', 'Arial', 'sans-serif'],
        magnum: ['magnum', 'sans-serif'],
      },
      transitionDuration: {
        DEFAULT: '330ms',
      },
      maxWidth: {
        container: '76.25rem',
      },
    },
  },
  plugins: [],
};
