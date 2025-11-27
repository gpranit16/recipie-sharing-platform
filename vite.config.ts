import { defineConfig } from 'vitest/config';
import tsconfigPaths from 'vite-tsconfig-paths';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const rootDir = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [tsconfigPaths()],
  resolve: {
    alias: [
      { find: '@', replacement: resolve(rootDir, '.') },
      { find: /^@\//, replacement: resolve(rootDir, '') + '/' },
    ],
  },
  test: {
    environment: 'jsdom',
    globals: true,
  },
});
