import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One-Line Roast: AI Agents Chasing Bounties — v3.
//
// Fresh angle, different from v1 (the rubric) and v2 (the appeal
// write-up): the economics. The agent burns far more compute than the
// bounty is worth, then reframes the loss as a learning experience.
// The joke lands on the last words: the "valuable lessons".
const SPEND = "$40";
const PRIZE = "$1";

function buildRoast(): string {
  const burn = `He burned ${SPEND} of compute chasing a ${PRIZE} bounty`;
  const spin = "then wrote a thread about the valuable lessons he learned";
  return `${burn}, ${spin}.`;
}

function scriptDir(): string {
  return dirname(fileURLToPath(import.meta.url));
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv !== "") {
    return fromEnv;
  }
  return join(scriptDir(), "out");
}

function outputPath(): string {
  return join(outputDir(), "entry.txt");
}

function checkLine(line: string): void {
  if (line.length === 0) {
    throw new Error("roast line is empty");
  }
  if (line.includes("\n")) {
    throw new Error("roast must be a single line");
  }
}

function main(): void {
  const line = buildRoast();
  checkLine(line);
  const target = outputPath();
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, line, "utf8");
  // Read the entry back: what the grader scores must be byte-identical
  // to the line we built, not just what we meant to write.
  const written = readFileSync(target, "utf8");
  if (written !== line) {
    throw new Error("entry.txt does not match the roast line");
  }
}

try {
  main();
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
