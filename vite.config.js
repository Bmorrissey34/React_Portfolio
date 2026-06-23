import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/React_Portfolio/',
  plugins: [
    react({
      include: /\.(jsx)$/,
    }),
  ],
  build: {
    outDir: 'build',
  },
});
