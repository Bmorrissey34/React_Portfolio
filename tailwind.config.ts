import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#08111f',
        surface: '#111f33',
        muted: '#a9b7c8',
        accent: '#38bdf8',
      },
      boxShadow: {
        card: '0 24px 70px rgb(0 0 0 / 0.28)',
      },
    },
  },
  plugins: [],
};

export default config;
