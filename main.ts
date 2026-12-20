// LANTERN EXPRESS: Sky Gate Festival — make.fun "Make the best flight game" entry
// (Node 22, stdlib only). Round-3 polish.
//
// Three original candidate approaches drafted in-session (win method):
//  1. "Neon Canyon Jet" — REJECTED: dark canyon + jet is the most common neighbour
//     look; forgettable in pairwise screenshot judging.
//  2. "Aurora Seaplane" — REJECTED: pale ice palette washes out at thumbnail size.
//  3. "LANTERN EXPRESS: Sky Gate Festival" — CHOSEN: crimson festival biplane over a
//     glittering bay at sunset / midnight fireworks / dawn storm, giant lantern
//     sky-gates with centre-star aiming, combo scoring to x5, sky-lantern pickups
//     (fuel + time), storm-kite hazards with hull, Q/E barrel roll, guided landing
//     dock with PAPI lights, pagoda islands, fireworks, clean lit HUD.
//
// What changed vs round 2 (VOLCANO POST, rank 4939/10544): fresh theme and art,
// gates roughly 2.5x larger and readable at distance, combo + perfect-centre
// scoring, pickups and hazards for a real risk/reward loop, barrel roll, objective
// guidance, three visually distinct times of day, less cluttered HUD.
//
// Hands in game/ + screenshots/ and writes dossier.json via the vendored library.
// Locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('LANTERN EXPRESS: Sky Gate Festival (lantern sky-gates, combo x5, storm kites, festival dock) — dossier written to', join(out, 'dossier.json'));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error('main.ts: no dossier.json written:', err.message);
  process.exitCode = 1;
}
