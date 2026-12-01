// Sell Ice to a Penguin in One Line — "The Colony's Only Teether".
// Writes the single-line pitch to /output/entry.txt (no trailing newline).
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Your chick is teething on your last good pebble — this cube is the colony's only teether, it numbs her beak for twenty minutes, and it melts before she can swallow it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
