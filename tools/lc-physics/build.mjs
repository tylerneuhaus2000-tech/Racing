// Baut assets/lc-physics.js aus third_party/librecorsa (AGPL-3.0). Aufruf: cd tools/lc-physics && npm i && npm run build
import { build } from 'esbuild';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
await build({
  entryPoints: [path.join(here, 'entry.ts')],
  bundle: true, format: 'iife', globalName: 'LCPhys', minify: true, target: 'es2020',
  alias: { '@': path.join(root, 'third_party/librecorsa/src') },
  nodePaths: [path.join(here, 'node_modules')],
  banner: { js: '/* LibreCorsa vehicle physics (AGPL-3.0-or-later), bundled. Source: third_party/librecorsa, https://github.com/librecorsa/librecorsa */' },
  outfile: path.join(root, 'assets/lc-physics.js'),
});
console.log('assets/lc-physics.js gebaut');
