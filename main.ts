import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_LENGTH = 160;

const LINE =
  "It's 3 PM, I'm bone-dry, and you've checked your phone six times — I'm your mug, not a paperweight, please refill me before I text your kettle.";

const checks: Array<[boolean, string]> = [
  [LINE.length >= 1, "LINE must not be empty"],
  [LINE.length <= MAX_LENGTH, `LINE exceeds ${MAX_LENGTH} characters`],
  [!/[\r\n]/.test(LINE), "LINE must be a single line"],
  [LINE === LINE.trim(), "LINE must not have leading or trailing whitespace"],
  [!/https?:\/\/|www\./i.test(LINE), "LINE must not contain a link"],
  [!/ {2}/.test(LINE), "LINE must not contain double spaces"],
];

for (const [passed, message] of checks) {
  if (!passed) throw new Error(message);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${LINE}\n`, "utf8");

console.log(LINE);
console.log(`${LINE.length} characters`);
