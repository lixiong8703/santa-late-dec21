// The Neighbour's Cat Takes the Blame — one line, at most 140 characters. R4 revised after independent R3 review.
// Champion of a 16-candidate tournament (see REQ.md / CANDIDATES.md).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "Ho ho\u2014sorry. Your roof had fresh snow, no footprints, and a Ring camera; I waited for the neighbour's cat to take the blame.";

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
