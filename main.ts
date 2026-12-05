// Viral AI One-Line Jokes — make.fun entry for @kaka-aja.
// Writes one original one-line joke to /output/entry.txt.
// Node 22, standard library only, fully deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: setup (a question every worker asks the AI) + punchline
// (the AI spares us the boring work but leaves us the meetings —
// the one part of the job everyone recognises and nobody wants).
const JOKE =
  "I asked the AI if it will take my job; it said, 'Don't worry — I'll only take the boring parts. The meetings are still yours.'";

// Where the entry goes: the sandbox mounts /output; a local run may
// override it with MAKEFUN_OUTPUT_DIR.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const ENTRY_PATH = join(OUTPUT_DIR, "entry.txt");

// Self-check the gate before writing: one line, 1–280 characters,
// not only whitespace. A trailing newline would be a second line,
// so the file holds exactly the joke, nothing else.
if (JOKE.length < 1 || JOKE.length > 280) {
  throw new Error(`joke is ${JOKE.length} characters, must be 1-280`);
}
if (JOKE.includes("\n") || JOKE.trim().length === 0) {
  throw new Error("joke must be a single non-empty line");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(ENTRY_PATH, JOKE, "utf8");
console.log(`wrote ${JOKE.length}-character joke to ${ENTRY_PATH}`);
