// The Houseplant's Long Memory — make.fun entry.
// Writes the houseplant's one-line note to /output/entry.txt.
// The note is a single fixed string: polite on the surface, cutting
// underneath, built on one concrete detail of plant life (condensation
// on the window), with no explanation of its own joke.
import { mkdirSync, writeFileSync } from "node:fs";

const NOTE =
  "No rush — I've learned to drink the condensation off the window; it's almost like being remembered.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", NOTE + "\n", "utf8");
