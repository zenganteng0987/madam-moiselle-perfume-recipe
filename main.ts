import { mkdirSync, writeFileSync } from "node:fs";

// Original inspired-by recipe from the public notes; 274 chars, gate 1-280.
const entry =
  "Citrus-rose Madam Moiselle inspired-by: 30ml perfumer alcohol+drops orange10 mandarin8 bergamot8 orange-blossom6; Turkish rose8 jasmine8 ylang4 mimosa4; patchouli6 white-musk6 vanilla4 vetiver3 tonka3 opoponax2. Seal dark 3wk, shake daily, filter. Patch-test; no flame/eyes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
