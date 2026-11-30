// One Word Monday — the entry program.
// Monday, in exactly one word: re-entry into the week, like a capsule
// coming back through the atmosphere. The program writes that word,
// and nothing else, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const WORD = "Reentry";
const OUTPUT_PATH = "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, WORD, "utf8");
