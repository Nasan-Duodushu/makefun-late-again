// Late Again: Funniest One-Line Excuse — u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c
// A late-for-work excuse with a premise the field will not use: the office
// keycard demagnetised itself overnight, and the morning went to proving
// employment. Straight face, boss-believable, no alarm, traffic or dog.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_PATH = join(OUT_DIR, "entry.txt");
const MAX_CHARS = 159;

// The entry: a keycard that quit overnight; the twist is the hour spent
// proving the narrator works there at all.
const ENTRY =
  "The office keycard demagnetised itself overnight. I spent an hour proving I work here.";

function fail(reason: string): never {
  throw new Error(`entry failed check: ${reason}`);
}

if (/[\r\n]/.test(ENTRY)) fail("singleLine");
if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) fail("withinChars");
if (ENTRY.split(/\s+/).filter(Boolean).length > 30) fail("tooWordy");
if (!/keycard/.test(ENTRY)) fail("freshPremise");
if (/alarm|traffic|dog/.test(ENTRY)) fail("noBannedPremise");
if (!/proving I work here\.$/.test(ENTRY)) fail("punchLast");

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, ENTRY, "utf8");
console.log(`entry: ${ENTRY}`);
console.log(`chars: ${ENTRY.length}/${MAX_CHARS}`);
console.log(`wrote ${OUT_PATH}`);
