import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Sorry — I heard 'set a timer for 10 minutes' as 'set a timer for 10 months.' Your pasta will be ready in March.";

function main(): void {
  if (TEXT.length < 1 || TEXT.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${TEXT.length}`);
  }
  if (TEXT.trim().length === 0 || /[\u0000-\u001f\u007f]/.test(TEXT)) {
    throw new Error("entry must be a single non-blank line without control characters");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
  console.log(`saved ${TEXT.length} characters to entry.txt`);
}

main();
