import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line excuse: a small morning lie, now worn all day — ducks included.
// The joke is commitment: changing would admit the trousers were pajamas.
const excuse =
  "At 9 a.m. I told the delivery driver these were 'linen trousers,' so I'm stuck wearing the lie — ducks and all — until he forgets my face.";

// Gate guard: exactly one line, 1-200 characters, never blank.
if (excuse.includes("\n") || excuse.trim().length === 0 || [...excuse].length > 200) {
  throw new Error("entry must be one non-blank line of at most 200 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
