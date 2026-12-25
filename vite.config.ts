import { readFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';
import { contentPlugin } from './build/content.ts';

/** Lists the built files, so that the site can keep all lessons for offline reading. */
const offlineList = (): Plugin => ({
  name: 'offline-list', apply: 'build',
  generateBundle(_, bundle) {
    const files = Object.keys(bundle).filter((f) => /\.(js|css)$/.test(f));
    this.emitFile({ type: 'asset', fileName: 'offline.json', source: JSON.stringify(files) });
  },
});

/** Writes licenses.txt: the licence of every library and font that ends up in the site. */
const licenseList = (): Plugin => ({
  name: 'license-list', apply: 'build',
  generateBundle(_, bundle) {
    const names = new Set<string>();
    for (const f of Object.values(bundle)) if (f.type === 'chunk') for (const id of f.moduleIds) {
      const m = /node_modules\/((?:@[^/]+\/)?[^/]+)/.exec(id);
      if (m) names.add(m[1]);
    }
    for (const name of Object.keys(JSON.parse(readFileSync('package.json', 'utf8')).dependencies)) names.add(name);
    const parts = [...names].sort().map((name) => `${name}\n${'='.repeat(name.length)}\n\n${readFileSync(`node_modules/${name}/LICENSE`, 'utf8').trim()}\n`);
    parts.push('Dart, Flutter and DevTools\n==========================\n\nBSD 3-Clause, by the Dart project authors and the Flutter authors.\nThe full notices are in sdk/NOTICES-flutter.txt and sdk/NOTICES-devtools.txt.\n');
    this.emitFile({ type: 'asset', fileName: 'licenses.txt', source: parts.join('\n\n') });
  },
});

// Relative URLs and hash routes: the build runs from any folder of any static host.
export default defineConfig({
  base: './',
  oxc: { jsx: { runtime: 'automatic', importSource: 'preact' } },
  optimizeDeps: { rolldownOptions: { transform: { jsx: { runtime: 'automatic', importSource: 'preact' } } } },
  plugins: [contentPlugin(), offlineList(), licenseList()],
  build: { target: 'es2022', chunkSizeWarningLimit: 900 },
});
