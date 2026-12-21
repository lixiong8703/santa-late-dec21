// The Neighbour's Cat Takes the Blame — one line, at most 140 characters.
// Champion of a 16-candidate tournament (see REQ.md / CANDIDATES.md).
// R3 independent review rejected the first champion (cookies and a polite
// note) as predictable; this line won the rematch on specific detail:
// fresh snow, no footprints, a Ring camera, and a cat framed for it.
// Santa speaks in first person, sly rather than described from outside.
// The excuse also explains the lateness: he waited, on purpose, for an alibi.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "Ho ho—sorry. Your roof had fresh snow, no footprints, and a Ring camera; I waited for the neighbour's cat to take the blame.";

if (line.length < 1 || line.length > 140) {
  throw new Error(`entry length ${line.length} outside 1..140`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== line + "\n") throw new Error("read-back mismatch");
console.log(line);
