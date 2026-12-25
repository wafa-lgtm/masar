// Builds the in-browser Dart and Flutter compilers that the site hosts itself.
//
//   node tools/build-sdk.mjs            everything
//   node tools/build-sdk.mjs --tracer   only the step debugger
//   node tools/build-sdk.mjs --force    rebuild the compilers after a Flutter upgrade
//
// Needs the Flutter SDK on PATH (or FLUTTER_ROOT). It runs the official
// `package:dartpad` setup command, drops the files the site never loads, and
// gzips the rest to `<name>.z`. public/sw.js unpacks them in the browser, so
// the result works on any static host and no file comes near GitHub's limits.
import { execFileSync } from 'node:child_process';
import { copyFileSync, createReadStream, createWriteStream, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { pipeline } from 'node:stream/promises';
import { fileURLToPath } from 'node:url';
import { constants, createGzip } from 'node:zlib';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const cache = join(root, '.cache/sdk');
const out = join(root, 'public/sdk');
const dart = process.env.FLUTTER_ROOT ? join(process.env.FLUTTER_ROOT, 'bin/dart') : 'dart';
const run = (args, cwd) => execFileSync(dart, args, { cwd, stdio: 'inherit' });

const DROP = [
  /\.map$/, /\.symbols$/, /^canvaskit\/(skwasm|wimp|webparagraph)/,
  /^devtools\/canvaskit\/(skwasm|wimp|webparagraph)/, /^devtools\/main\.dart\.(wasm|mjs)$/,
  /^devtools\/assets\/packages\/perfetto_ui_compiled/, /NOTICES$/, /flutter_service_worker\.js$/,
];

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]);

async function pack(kind, src) {
  const v = JSON.parse(readFileSync(join(src, 'version.json'), 'utf8'));
  const id = kind === 'flutter' ? `flutter-${v.properties.flutterVersion}` : `dart-${v.dartVersion}`;
  const dest = join(out, id);
  const files = {};
  for (const file of walk(src)) {
    const rel = relative(src, file).replaceAll('\\', '/');
    if (DROP.some((r) => r.test(rel))) continue;
    if (kind === 'dart' && rel.startsWith('devtools')) continue;
    const target = join(dest, rel + '.z');
    mkdirSync(dirname(target), { recursive: true });
    await pipeline(createReadStream(file), createGzip({ level: constants.Z_BEST_COMPRESSION }), createWriteStream(target));
    files[rel] = statSync(target).size;
  }
  console.log(`${id}: ${Object.keys(files).length} files, ${(Object.values(files).reduce((a, b) => a + b, 0) / 1e6).toFixed(1)} MB`);
  // Files the engine needs before the first run; the page downloads these with a progress bar.
  const core = kind === 'flutter'
    ? ['worker.js', 'worker.wasm', 'sdk.tar', 'sandbox.js', 'sandbox_runtime.js', 'dart_sdk.js', 'flutter_web.js']
    : ['worker.js', 'worker.wasm', 'sdk.tar', 'sandbox.js', 'sandbox_runtime.js', 'dart_sdk.js'];
  for (const f of core) if (!files[f]) throw new Error(`Missing ${f} in ${id}`);
  return { path: `${id}/`, dart: v.dartVersion, flutter: v.properties.flutterVersion ?? null, core: core.map((f) => [f, files[f]]) };
}

// The step debugger: a Dart program, compiled to JavaScript.
const tracer = join(root, 'tools/tracer');
mkdirSync(join(root, 'public/tracer'), { recursive: true });
run(['pub', 'get'], tracer);
run(['compile', 'js', '-O4', '--no-source-maps', '-o', join(root, 'public/tracer/tracer.js'), 'web/main.dart'], tracer);
rmSync(join(root, 'public/tracer/tracer.js.deps'), { force: true });
if (process.argv.includes('--tracer')) process.exit(0);

mkdirSync(cache, { recursive: true });
writeFileSync(join(cache, 'pubspec.yaml'), 'name: sdk_setup\npublish_to: none\nenvironment:\n  sdk: ^3.12.0\ndev_dependencies:\n  dartpad: 0.2.2\n');
run(['pub', 'get'], cache);
if (!existsSync(join(cache, 'dart/version.json')) || process.argv.includes('--force')) {
  rmSync(join(cache, 'dart'), { recursive: true, force: true });
  run(['run', 'dartpad', 'setup', 'dart', '-o', 'dart'], cache);
}
if (!existsSync(join(cache, 'flutter/version.json')) || process.argv.includes('--force')) {
  rmSync(join(cache, 'flutter'), { recursive: true, force: true });
  run(['run', 'dartpad', 'setup', 'flutter', '--no-use-cdn', '-o', 'flutter'], cache);
}
rmSync(out, { recursive: true, force: true });
const manifest = { dart: await pack('dart', join(cache, 'dart')), flutter: await pack('flutter', join(cache, 'flutter')) };
copyFileSync(join(cache, 'flutter/assets/NOTICES'), join(out, 'NOTICES-flutter.txt'));
copyFileSync(join(cache, 'flutter/devtools/assets/NOTICES'), join(out, 'NOTICES-devtools.txt'));
writeFileSync(join(out, 'manifest.json'), JSON.stringify(manifest, null, 1));
