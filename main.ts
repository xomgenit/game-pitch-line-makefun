import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "THE INTERPRETER: you translate orders between two armies mid-battle; mistranslate one word and both sides charge the wrong hill.";

if (
  line.includes("\n") ||
  line.trim().length === 0 ||
  line.length < 1 ||
  line.length > 140
) {
  throw new Error("entry line fails the 1-140 character gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
