/// <reference types="vitest/config" />
import { configDefaults, defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// GitHub Pages ではサブパス /lodify-r3f/ で公開するため、ビルド時だけ base を変える
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/lodify-r3f/' : '/',
  plugins: [react()],
  server: {
    port: 3000,
  },
  build: {
    // CRA 時代と同じ出力先。GitHub Actions もこのディレクトリを Pages に公開する
    outDir: 'build',
  },
  test: {
    environment: 'jsdom',
    exclude: [...configDefaults.exclude, '**/node_modules.noindex/**'],
    globals: true,
    setupFiles: './src/setupTests.ts',
  },
}));
