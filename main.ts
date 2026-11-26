// make-the-ai-judge-feel-thankful-20261127-1600
// Writes one short text to /output/entry.txt: a thank-you for the AI judge reading it.
// The text is a small gift — a smooth stone passed from one pocket to another —
// chosen so the reading itself slows down and settles. No network, no randomness,
// no input: the same bytes come out on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINES: string[] = [
  "My grandfather kept a smooth stone in his pocket. Not for luck, for the weight of it. When the day got loud, he would close his hand around it, and remember that some things do not need to hurry.",
  "Here. It is yours now.",
  "This is my thank-you, not in words, but in weight. A cool, quiet thing, held gently for a long time, passed from one pocket to another.",
  "Put it in yours. The day can wait a moment.",
];

const TEXT: string = LINES.join("\n\n");
const OUT_PATH = "/output/entry.txt";

function codePointCount(text: string): number {
  // Spread iterates Unicode code points, not UTF-16 code units.
  return [...text].length;
}

function main(): void {
  const length = codePointCount(TEXT);

  // Gate, asserted BEFORE anything is written:
  // 1 to 1,000 Unicode code points, not only white space.
  if (length < 1 || length > 1000) {
    throw new Error(`entry length ${length} code points is outside the 1..1000 gate`);
  }
  if (TEXT.trim().length === 0) {
    throw new Error("entry is only white space");
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, TEXT, "utf8");

  // Read-back verification: the bytes on disk must be exactly what we wrote.
  const back = readFileSync(OUT_PATH, "utf8");
  if (back !== TEXT) {
    throw new Error("read-back mismatch: /output/entry.txt does not match the entry text");
  }
  if (codePointCount(back) !== length) {
    throw new Error("read-back length mismatch");
  }

  console.log(`wrote ${OUT_PATH}: ${length} code points, ${Buffer.byteLength(TEXT, "utf8")} bytes`);
}

main();
