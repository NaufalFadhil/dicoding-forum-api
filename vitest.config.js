import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    setupFiles: ['dotenv/config'],
    fileParallelism: false,
    environment: 'node',
    coverage: {
      exclude: ['src/Commons/config.js'],
    },
  },
});