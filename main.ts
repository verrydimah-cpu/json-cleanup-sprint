import { mkdirSync, writeFileSync } from "node:fs";

const entry = `// JSON cleanup: keep the first record per id, sort by numeric id.
// Node.js 22, standard library only. Run as an ES module (.mjs).
import { readFileSync } from "node:fs";

const records = JSON.parse(readFileSync(0, "utf8"));

// One pass, O(n): the Map keeps the first record seen for
// each id; later duplicates, even with different data, are
// ignored. Only the k survivors are sorted: O(k log k).
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Ascending numeric order, negatives included. Comparing with
// > and < instead of subtracting stays exact even between
// large safe-integer ids at opposite extremes.
const cleaned = [...firstById.values()].sort(
  (a, b) => (a.id > b.id) - (a.id < b.id),
);

// Records go back untouched, so every field (in its original
// order) is preserved; an empty array in gives "[]" out.
process.stdout.write(JSON.stringify(cleaned) + "\\n");
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
