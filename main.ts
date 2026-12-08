// BTC Tomorrow: Sharpest Price Call Wins — entry program.
//
// The call is fixed in this file: it was written from the market picture on
// 8 December 2026 (BTC ~$47,850, rebounding from Saturday's $40,800 low as
// the quantum-scare sell-off fades) and the program's only job is to write
// it, unchanged, to the grader's output file.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "BTC grinds higher tomorrow, tagging $50,000 as the relief rally from Saturday's $40,800 washout keeps running while quantum-scare selling fades and dip buyers defend every pullback. The call is dead if BTC closes the day below $46,000.";

// Gate: entry.txt must be 1-400 chars. Fail loudly instead of writing an
// invalid entry if the call ever grows past the limit.
if (CALL.length > 400) {
  console.error(`call is ${CALL.length} chars, over the 400-char gate`);
  process.exit(1);
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, CALL, "utf8");
  console.log(`wrote ${CALL.length} chars to ${target}`);
}

main();
