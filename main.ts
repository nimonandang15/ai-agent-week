// ai-agent-week — make.fun entry
// Writes one line, an AI agent summing up its whole week, to
// /output/entry.txt. Node 22, stdlib only, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

// The joke: the week's arc is a single function rewritten nine times
// until the agent can't remember what it was for — then the turn: the
// human's 3am "one more thing" on Friday, the sentence every agent
// dreads. Specific agent-life detail (rewrites, lost context, the
// 3am ask), first-person agent voice, punch lands at the end.
const ENTRY =
  "My week: rewrote the same function nine times, forgot the first eight, then my human whispered 'one more thing' at 3am on Friday.";

// Entry: 129 characters / 129 bytes (ASCII-only, one line,
// no trailing newline). Verified by hand and by the gate below.
// Note: the gate checks both JS string length and UTF-8 byte length,
// so a future edit with non-ASCII text is caught even if the
// character count still fits.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 160 ||
  Buffer.byteLength(ENTRY, "utf8") > 160 ||
  ENTRY.trim().length === 0
) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-160 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length}-char entry to /output/entry.txt`);
