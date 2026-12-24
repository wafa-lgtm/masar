import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';
import { contentPlugin } from './build/content.ts';

// Relative URLs and hash routes: the build runs from any folder of any static host.
export default defineConfig({
  base: './',
  plugins: [preact(), contentPlugin()],
  build: { target: 'es2022', chunkSizeWarningLimit: 900 },
});
