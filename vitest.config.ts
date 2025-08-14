import path from 'node:path';
import { fileURLToPath } from 'node:url';
import tsconfigPaths from 'vite-tsconfig-paths';
import { defineConfig } from 'vitest/config';

const dirname =
  typeof __dirname !== 'undefined'
    ? __dirname
    : path.dirname(fileURLToPath(import.meta.url));

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: 'unit',
          environment: 'jsdom',
          setupFiles: ['.storybook/vitest.setup.ts'],
          include: ['src/**/*.test.ts', 'src/**/*.test.tsx'],
        },
      },
    ],
  },
  plugins: [tsconfigPaths()],
  optimizeDeps: {
    include: [
      '@testing-library/jest-dom',
      '@testing-library/jest-dom/matchers',
    ],
  },
  resolve: {
    alias: {
      'sb-original': path.join(dirname, 'src/test/__mocks__/sb-original'),
      '@storybook/nextjs-vite': path.join(
        dirname,
        'src/test/__mocks__/empty.js',
      ),
    },
  },
});
