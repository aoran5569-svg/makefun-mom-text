import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const line = "HI HONEY IT'S MOM. WHY AREN'T YOU ANSWERING THE TEXT I HAVEN'T SENT YET? LOVE, MOM";
const gate = 120;
if (!line.trim() || [...line].length > gate || line.includes("\n")) throw new Error("gate");
const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line, { mode: 0o644 });
