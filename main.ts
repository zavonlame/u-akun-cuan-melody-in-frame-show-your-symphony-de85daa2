// Melody in Frame — SYMPHONY Prelude entry runner.
//
// The artwork is rendered ahead of time (see render.py in the notes
// directory) and committed as entry.png. This script's only job is to
// place that finished image where the grader expects it:
//   $MAKEFUN_OUTPUT_DIR/entry.png
//
// Nothing is drawn, fetched, or generated here at grade time, so the
// run works on the grader's plain Node image with no browser, no
// fonts, and no network.

import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  statSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ARTWORK_NAME = "entry.png";
const MAX_BYTES = 1_048_576;

function fail(message: string): never {
  console.error(`melody-entry: ${message}`);
  process.exit(1);
}

// Resolve the artwork next to this script, never from the caller's
// working directory, so `node main.ts` behaves the same anywhere.
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, ARTWORK_NAME);

if (!existsSync(source)) {
  fail(`artwork missing: ${source}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  fail("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, ARTWORK_NAME);

copyFileSync(source, target);

const size = statSync(target).size;
if (size > MAX_BYTES) {
  fail(`entry.png is ${size} bytes, over the ${MAX_BYTES} byte limit`);
}

// Confirm the copy is really a PNG, not a truncated or renamed file.
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const head = readFileSync(target).subarray(0, PNG_MAGIC.length);
if (!head.equals(PNG_MAGIC)) {
  fail(`${target} does not start with a PNG signature`);
}

console.log(`melody-entry: wrote ${target} (${size} bytes)`);
