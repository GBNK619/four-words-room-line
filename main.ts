import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  'The room went silent after my demo crashed. "It worked five minutes ago," I said, to twenty people.';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read-back validation: the file must contain exactly the entry string,
// and the length must be within the competition's 1–140 character gate.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  console.error(`Validation failed: entry.txt content differs from the entry string.`);
  process.exit(1);
}
if (written.length < 1 || written.length > 140) {
  console.error(
    `Validation failed: entry length ${written.length} is outside the 1–140 character range.`,
  );
  process.exit(1);
}
console.log(`Validated ${written.length} characters in ${outPath}`);
