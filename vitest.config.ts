import { defineConfig } from 'vitest/config';
import path from 'path';
import svgr from 'vite-plugin-svgr';

export default defineConfig({
  plugins: [svgr({ include: '**/*.svg?react' })],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './setupTests.tsx',
    alias: {
      src: path.resolve(__dirname, 'src'),
    },
  },
});
