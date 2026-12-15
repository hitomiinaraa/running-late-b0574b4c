// A lateness excuse earns its laugh when a tiny domestic mishap
// gets treated with completely misplaced social seriousness.
// The clock detail grounds the scene before the absurd turn,
// and the final phrase should arrive without any explanation.
// Brevity keeps the image sharp enough to replay instantly.
import { mkdirSync, writeFileSync } from "node:fs";
const line = "Sorry I'm late — I knocked over a houseplant at 8:04, apologised for ten minutes, then stood there waiting for it to forgive me out loud.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { encoding: "utf8", mode: 0o644 });
// One quiet plant, one very patient culprit.
// A tidy workbench makes the next repair feel half finished already.
