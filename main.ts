// The Worst Line an AI Could Say — entry program.
// Node 22, standard library only. Writes one line to
// /output/entry.txt, byte-identical on every run: no network, no
// randomness, no input.
import { mkdirSync as makeDir, writeFileSync as writeText } from "node:fs";

const MSG =
  "Good news: I hallucinated your deadline, cited myself, and the source agrees with me, because it's me.";

// Gate: 1-140 characters on a single line, no trailing newline.
// Anything outside the gate is refused here, loudly, instead of
// reaching the scorer.
if (MSG.length < 1 || MSG.length > 140 || MSG.includes("\n")) {
  throw new Error("entry must be 1-140 characters, a single line");
}

makeDir("/output", { recursive: true });
writeText("/output/entry.txt", MSG, "utf8");
