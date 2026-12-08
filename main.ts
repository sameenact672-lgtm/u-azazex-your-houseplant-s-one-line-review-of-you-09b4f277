import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const houseplantReview =
  "He talks to me when he's lonely and waters me when he remembers, so I'm less a houseplant than a green voicemail with roots";
const outputPath = "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, houseplantReview + "\n", "utf8");
console.log(houseplantReview);
