import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");
const text = readFileSync(entryPath, "utf-8");

// Hard gate from the rules: 1-140 UTF-8 characters, non-blank.
const chars = [...text].length;
if (text.trim().length === 0) throw new Error("entry.txt is blank");
if (chars > 140) throw new Error(`entry.txt is ${chars} chars, over the 140-char limit`);

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf-8");
console.log(`wrote entry.txt (${chars} chars)`);
