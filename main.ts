// Monday Bus Fare Is a Heist
// One honest line, in the wallet's own voice, the day after payday.
// The culprits are named with exact amounts: rent, a cousin's wedding
// envelope, and a Steam sale that was only ever "deals" in quotation marks.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You fed me $3,184 Friday and whispered 'we're back'; by Saturday $1,725 rent, your cousin's $300 wedding envelope, and $412 of Steam 'deals' left me guarding $7.43 like Monday bus fare is a heist.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`line must be 1-200 characters, got ${text.length}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("line must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
}

validate(line);

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  // No trailing newline: entry.txt is exactly the one judged line.
  writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
  console.log(line);
}

main();
