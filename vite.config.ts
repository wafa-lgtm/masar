import { defineConfig, type Plugin } from 'vite';
import preact from '@preact/preset-vite';
import { contentPlugin } from './build/content.ts';

/** Lists the built files, so that the site can keep all lessons for offline reading. */
const offlineList = (): Plugin => ({
  name: 'offline-list', apply: 'build',
  generateBundle(_, bundle) {
    const files = Object.keys(bundle).filter((f) => /\.(js|css)$/.test(f));
    this.emitFile({ type: 'asset', fileName: 'offline.json', source: JSON.stringify(files) });
  },
});

// Relative URLs and hash routes: the build runs from any folder of any static host.
export default defineConfig({
  base: './',
  plugins: [preact(), contentPlugin(), offlineList()],
  build: { target: 'es2022', chunkSizeWarningLimit: 900 },
});
