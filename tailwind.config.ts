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
        background: '#08090f',
        surface: '#10121c',
        muted: '#a4a8ba',
        accent: '#67e8f9',
      },
      boxShadow: {
        card: '0 24px 70px rgb(0 0 0 / 0.28)',
      },
    },
  },
  plugins: [],
};

export default config;
