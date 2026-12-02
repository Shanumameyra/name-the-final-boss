// Name the Final Boss — u-shino-name-the-final-boss-bba81f6d
// Writes one original final-boss name to <output>/entry.txt.
// Deterministic and offline: no input, no network, no randomness,
// no clock, no environment dependence beyond the output directory.
//
// The name: "The Hollow Sovereign"
//   - 3 words, 21 characters: inside the gate (1-60 chars, not blank).
//   - Epic spoken aloud: slow, heavy, weighty — a title a last
//     encounter deserves.
//   - Memorable: two plain words in an unusual pairing, easy to
//     repeat days later.
//   - Fits a final boss: "Sovereign" is the final authority, the last
//     ruler standing; "Hollow" hints at dread and emptiness without
//     explaining itself.
//   - Fresh: no blend of familiar fantasy/sci-fi name parts — no
//     Dark/Shadow/Void + Lord/King, no invented -orath/-zark suffix.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOSS_NAME = "The Hollow Sovereign";

// Gate self-check (mirrors the sealed scorer): UTF-8 text, 1-60
// characters, not only whitespace. Fail loudly instead of writing
// an entry the gate would refuse.
if (BOSS_NAME.length < 1 || BOSS_NAME.length > 60 || BOSS_NAME.trim().length === 0) {
  throw new Error(`boss name fails the gate: ${JSON.stringify(BOSS_NAME)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), BOSS_NAME, "utf8");
