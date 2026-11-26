// One-star review of something essential.
// Writes a single-line, deadpan one-star review of the queue —
// the everyday essential nobody can avoid — to /output/entry.txt.
// No trailing newline: the gate counts 1–160 characters, single line.
import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "The queue moves exactly one person every time I check my phone, and the man ahead of me always has a question the cashier has never heard before.";

// Guard the gate: the entry must be 1–160 characters, one line, no
// trailing newline. Fail loudly here rather than shipping a bad file.
const chars = [...review].length;
if (chars < 1 || chars > 160 || review.includes("\n")) {
  throw new Error(`review is ${chars} characters, must be 1–160 on one line`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
