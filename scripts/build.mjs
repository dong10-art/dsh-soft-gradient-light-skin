/**
 * Build the shipped artifacts from `src/`:
 *
 *   src/client/index.ts  ->  client.js   (wrapped in the __ModuleLoader__ factory format)
 *   src/index.ts         ->  index.js    (plain ESM host entry)
 *
 * Requires the devDependencies (`npm install`), then `npm run build`.
 * The react package stays external: the browser module table supplies it.
 * Regenerating client.js after a src change is expected before shipping.
 */

import { build } from 'esbuild'
import { readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const pkg = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'))

const banner = `/**
 * ${pkg.name} v${pkg.version} — client half, built from src/ by scripts/build.mjs.
 * Do not edit by hand; edit src/client/ and rebuild.
 * React comes from the browser module table (factory \`require\`).
 */`

// --- client: bundle the TS/TSX sources, then wrap them in the loader factory.
// The wrapper provides the CommonJS `module`/`exports`/`require` scope the
// bundled code expects; `require` is the factory parameter, so `react`
// resolves through the browser module table at runtime.
const clientResult = await build({
  entryPoints: [join(root, 'src', 'client', 'index.ts')],
  bundle: true,
  write: false,
  format: 'cjs',
  target: 'es2022',
  platform: 'browser',
  external: ['react'],
  jsx: 'transform',
  logLevel: 'warning',
})
const clientBody = clientResult.outputFiles[0].text
const clientJs = `${banner}
window.__ModuleLoader__.load({
  id: ${JSON.stringify(pkg.name)},
  factory(require) {
    var module = { exports: {} };
    var exports = module.exports;
${clientBody}
    return module.exports;
  },
});
`
await writeFile(join(root, 'client.js'), clientJs, 'utf8')

// --- host: a plain ESM entry (registration only).
const hostResult = await build({
  entryPoints: [join(root, 'src', 'index.ts')],
  bundle: true,
  write: false,
  format: 'esm',
  target: 'es2022',
  platform: 'neutral',
  logLevel: 'warning',
})
const hostJs = `${banner}
${hostResult.outputFiles[0].text}`
await writeFile(join(root, 'index.js'), hostJs, 'utf8')

console.log(`built client.js (${clientJs.length} bytes) and index.js (${hostJs.length} bytes)`)
