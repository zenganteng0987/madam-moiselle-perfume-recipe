import { mkdirSync, writeFileSync } from "node:fs";

// Original inspired-by recipe from the public notes (275 chars, gate 1-280).
const entry =
  "Madam Moiselle inspired-by: 30ml perfumer's alcohol + drops orange10 mandarin8 bergamot8 orange-blossom6; Turkish rose8 jasmine8 ylang-ylang4 mimosa4; patchouli6 white-musk6 vanilla4 vetiver3 tonka3 opoponax2. Macerate sealed dark 3wk, shake daily. Patch-test skin; no flame.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
