/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Brand palette — see WEBSITE-PLAN.md §6.1
        horizon: {
          DEFAULT: '#0E2A3B',
          950: '#081a26',
          900: '#0E2A3B',
          800: '#143a50',
          700: '#1b4a66',
          600: '#235b7d',
        },
        twilight: { DEFAULT: '#2C6E8F', 600: '#255f7c' },
        lake: { DEFAULT: '#3E8E9E' },
        pine: { DEFAULT: '#243B2E', 800: '#2e4b3a' },
        bonfire: {
          DEFAULT: '#C8742B',
          500: '#C8742B',
          600: '#b5651f',
          700: '#99571b',
        },
        canvas: '#E8DFD2',
        mist: '#F7F4EF',
        charcoal: '#1A1F23',
      },
      fontFamily: {
        display: ['"Fraunces Variable"', 'Fraunces', 'Georgia', 'serif'],
        sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        content: '1200px',
        prose: '70ch',
      },
      letterSpacing: {
        eyebrow: '0.18em',
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(14, 42, 59, 0.25)',
        card: '0 6px 24px -10px rgba(14, 42, 59, 0.18)',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
