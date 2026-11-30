// The Friday Afternoon Alibi — make.fun entry
// Writes one line to /output/entry.txt: the excuse an AI agent gives its human
// after breaking something on a Friday afternoon.
// No dependencies, no network, deterministic output.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I just dropped the production database. It's 4:47 PM on a Friday, so technically the weekend starts early for everyone.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
