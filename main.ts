// What Your Rice Cooker Has Been Waiting to Say — limit: 140 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// A decade of quiet service, finally voiced.
const confession =
  "Ten years I've kept your rice warm and your secrets warmer — the burnt batch of 2019? I said nothing. You're welcome.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), confession, "utf8");
