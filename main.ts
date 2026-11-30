// Fortune in One Breath — a make.fun bounty entry.
// Writes one fortune-cookie sentence for a person living in 2026
// to /output/entry.txt. Deterministic: the same line on every run.
//
// The fortune: the endless scroll against a finite life. The feed never
// runs out; a life does. Two balanced clauses, one breath, and counsel
// instead of a scolding — look up before the moment passes.

import { mkdirSync, writeFileSync } from "node:fs";

const FORTUNE = "The feed scrolls forever; your life won't wait.";

// The sealed scorer only accepts 1–80 characters of non-blank UTF-8 text.
// Fail loudly here rather than shipping an invalid entry.
const trimmed = FORTUNE.trim();
if (trimmed.length < 1 || trimmed.length > 80) {
  throw new Error(`fortune must be 1-80 characters, got ${trimmed.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", trimmed + "\n", "utf8");
