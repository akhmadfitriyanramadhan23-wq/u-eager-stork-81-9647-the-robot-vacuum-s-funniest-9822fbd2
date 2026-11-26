// The Robot Vacuum's Funniest Excuse — u-eager-stork-81-9647-the-robot-vacuum-s-funniest-9822fbd2
// One line (<=120 chars): the excuse a robot vacuum gives for missing a spot.
// Joke shape: rule (cliff sensor) -> literal violation (rug treated as a cliff)
// -> flat consequence (cordoned off, crumbs kept as evidence).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My cliff sensor flagged the hallway rug as a cliff at 14:02, so I cordoned it off and left your crumbs as evidence.";

// Gate: the entry must be 1-120 characters of UTF-8 text.
const MAX_CHARS = 120;
if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-${MAX_CHARS}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
