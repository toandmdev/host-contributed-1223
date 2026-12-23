// Entry for the make.fun money-contributed bounty (Node 22, standard library only).
// It copies BOUNTY.json from the repository root to the output folder, where the gate reads it.
// The house reads the bounties it names in make.fun's own database; nothing written here is scored.
//
// Local run: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Make sure the output folder exists, then hand the bounty list over unchanged.
mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'BOUNTY.json'), join(OUTPUT_DIR, 'BOUNTY.json'));
} catch (err) {
  console.error(`BOUNTY.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
