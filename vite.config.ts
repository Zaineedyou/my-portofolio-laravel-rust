import inertia from '@inertiajs/vite';
import react from '@vitejs/plugin-react';
import laravel from 'laravel-vite-plugin';
import { defineConfig, lazyPlugins } from 'vite-plus';

export default defineConfig({
  lint: {
    ignorePatterns: ['public/**', 'storage/**', 'target/**'],
    options: { denyWarnings: true, typeAware: true, typeCheck: true },
  },
  fmt: {
    printWidth: 120,
    tabWidth: 2,
    singleQuote: true,
    ignorePatterns: ['**/*.md', 'resources/views/**'],
  },
  plugins: lazyPlugins(() => [
    laravel({
      input: 'resources/js/app.tsx',
      refresh: ['resources/views/**'],
      detectTls: false,
    }),
    inertia(),
    react(),
  ]),
  server: {
    host: 'localhost',
    watch: { ignored: ['**/storage/**', '**/target/**'] },
  },
});
