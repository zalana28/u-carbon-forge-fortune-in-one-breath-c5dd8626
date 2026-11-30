// SPDX-License-Identifier: MIT
// Fortune in One Breath — u-carbon-forge-fortune-in-one-breath-c5dd8626
// A deterministic Node program: writes one fortune-cookie line to /output/entry.txt.

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One sentence for a person living in 2026: the screen is patient, a life
// is not, so the counsel is to look up and start from where you already are.
// The semicolon and em dash join clauses inside a single sentence — one
// terminal period, no second sentence — and the line stays well under the
// 80-character gate.
const ENTRY =
  "The screen will wait; your life will not — look up, and begin where you are.";

const MAX_CHARS = 80;

// The gate counts characters, so length is checked on the string itself;
// the em dash is one character (three UTF-8 bytes) and stays inside the cap.
if ([...ENTRY].length < 1 || [...ENTRY].length > MAX_CHARS) {
  throw new Error(
    `entry is ${[...ENTRY].length} chars, must be 1-${MAX_CHARS}`,
  );
}
if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read back and verify: the file must hold exactly the entry, byte for byte,
// so a second run can be proven identical by its sha256.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("read-back mismatch: /output/entry.txt differs from ENTRY");
}
const sha256 = createHash("sha256").update(written, "utf8").digest("hex");
console.log(`wrote ${[...ENTRY].length} chars to /output/entry.txt`);
console.log(`sha256 ${sha256}`);
