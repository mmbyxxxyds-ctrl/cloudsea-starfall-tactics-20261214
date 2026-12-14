// 云海星棋 · Cloudsea Starfall Tactics — hand-in program (Node 22+, stdlib only).
//
// The game is one self-contained page, game/index.html: open it in a desktop
// browser, no network and no build step. This program copies game/ and
// screenshots/ into the output directory the grader provides (/output, or
// MAKEFUN_OUTPUT_DIR when run by hand) and writes dossier.json there with the
// vendored make.fun library. If the library refuses anything, I walk the
// output myself, print every problem I can find, and exit 1 — a loud failure
// beats a silent bad hand-in.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, lstatSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The same caps the gate enforces, so a local run fails exactly the way
// the grader would.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(outDir, { recursive: true });
cpSync(join(repoRoot, 'game'), join(outDir, 'game'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
}

try {
  const dossier = buildDossier(outDir, caps);
  writeFileSync(join(outDir, 'dossier.json'), dossier);
  console.log(`main.ts: dossier.json written to ${join(outDir, 'dossier.json')} (${dossier.length} bytes)`);
} catch (error) {
  if (!(error instanceof DossierError)) throw error;
  const problems = findProblems(outDir, caps);
  console.error('main.ts: dossier refused. Problems found:');
  for (const p of problems.length ? problems : [error.message]) console.error(`  - ${p}`);
  console.error(`(buildDossier stopped at: ${error.message})`);
  process.exitCode = 1;
}

// Walk the output the same way the gate does and collect every problem,
// instead of stopping at the first one the library reports.
function findProblems(outDir: string, caps: DossierCaps): string[] {
  const problems: string[] = [];
  const gameDir = join(outDir, 'game');
  const shotsDir = join(outDir, 'screenshots');

  let entries = 0;
  let totalBytes = 0;
  let indexBytes = -1;
  const walk = (dir: string, rel: string) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = rel === '' ? entry.name : `${rel}/${entry.name}`;
      entries++;
      if (Buffer.byteLength(path) > caps.game_path_max_bytes) {
        problems.push(`game/${path}: path is over ${caps.game_path_max_bytes} bytes`);
      }
      const full = join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full, path);
      } else if (entry.isFile()) {
        const size = lstatSync(full).size;
        totalBytes += size;
        if (path === 'index.html') indexBytes = size;
      } else {
        problems.push(`game/${path}: not a plain file (no symlinks or special files)`);
      }
    }
  };
  if (existsSync(gameDir)) walk(gameDir, '');
  else problems.push('game/: missing');
  if (indexBytes < 0) problems.push('game/index.html: missing');
  if (entries > caps.game_max_files) {
    problems.push(`game/: ${entries} entries, over the ${caps.game_max_files} cap`);
  }
  if (totalBytes > caps.game_max_bytes) {
    problems.push(`game/: ${totalBytes} bytes, over the ${caps.game_max_bytes} cap`);
  }

  const shots = existsSync(shotsDir) ? readdirSync(shotsDir) : [];
  if (shots.length < 3 || shots.length > caps.screenshots.max) {
    problems.push(`screenshots/: ${shots.length} files, need 3 or ${caps.screenshots.max}`);
  }
  for (const name of shots) {
    const size = lstatSync(join(shotsDir, name)).size;
    if (!/\.(png|jpe?g)$/i.test(name)) problems.push(`screenshots/${name}: not PNG or JPEG`);
    if (size > caps.screenshots.max_bytes) {
      problems.push(`screenshots/${name}: ${size} bytes, over ${caps.screenshots.max_bytes}`);
    }
  }
  return problems;
}
