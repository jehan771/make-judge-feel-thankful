import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const opening =
  "My grandfather kept a smooth stone in his pocket. Not for luck, for the weight of it. When the day got loud, he would close his hand around it, and remember that some things do not need to hurry.";
const handover = "Here. It is yours now.";
const gratitude =
  "This is my thank-you, not in words, but in weight. A cool, quiet thing, held gently for a long time, passed from one pocket to another.";
const closing = "Put it in yours. The day can wait a moment.";

const TEXT = [opening, handover, gratitude, closing].join("\n\n");
const OUT_PATH = "/output/entry.txt";

function countCodePoints(value: string): number {
  return [...value].length;
}

function checkGate(value: string): void {
  const size = countCodePoints(value);
  if (size < 1 || size > 1000) {
    throw new Error(`text must be 1-1000 code points, got ${size}`);
  }
  if (value.trim().length === 0) {
    throw new Error("text must not be only whitespace");
  }
}

function main(): void {
  checkGate(TEXT);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, TEXT, "utf8");
  const roundTrip = readFileSync(OUT_PATH, "utf8");
  if (roundTrip !== TEXT) {
    throw new Error("read-back mismatch: written file differs from TEXT");
  }
  const points = countCodePoints(roundTrip);
  if (points !== countCodePoints(TEXT)) {
    throw new Error("read-back mismatch: code-point count changed");
  }
  const writtenBytes = Buffer.byteLength(roundTrip, "utf8");
  if (writtenBytes !== Buffer.byteLength(TEXT, "utf8")) {
    throw new Error(
      `read-back mismatch: written file is ${writtenBytes} bytes, expected ${Buffer.byteLength(TEXT, "utf8")}`,
    );
  }
  const bytes = Buffer.byteLength(TEXT, "utf8");
  console.log(`wrote ${OUT_PATH}: ${points} code points, ${bytes} bytes`);
}

main();
