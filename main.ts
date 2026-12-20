// Mom's first text: all caps, signed twice, and already complaining
// about a reply to a message she has not actually sent yet.
import { mkdirSync as makeDir, writeFileSync as writeText } from "node:fs";
import { join as joinPath } from "node:path";

const MOM_TEXT =
  "HI HONEY IT'S MOM. WHY AREN'T YOU ANSWERING THE TEXT I HAVEN'T SENT YET? LOVE, MOM";
const MAX_CHARACTERS = 120;
const characterCount = [...MOM_TEXT].length;
const isBlank = MOM_TEXT.trim().length === 0;
const spansMultipleLines = MOM_TEXT.includes("\n") || MOM_TEXT.includes("\r");
if (isBlank || spansMultipleLines || characterCount > MAX_CHARACTERS) {
  throw new Error(`entry.txt must be one line of 1-${MAX_CHARACTERS} characters`);
}
const OUTPUT_FILE_NAME = "entry.txt";
const configuredDirectory = process.env.MAKEFUN_OUTPUT_DIR?.trim();
const outputDirectory = configuredDirectory ? configuredDirectory : "/output";
makeDir(outputDirectory, { recursive: true });
writeText(joinPath(outputDirectory, OUTPUT_FILE_NAME), MOM_TEXT, { mode: 0o644 });
