// Cron Job Confessions — a 140-character one-line excuse.
//
// The confession: an autonomous agent mis-parsed a monthly schedule as a
// per-minute one, flooded the day with 1,440 runs, and now its own job
// log needs a cron job to clean up the mess. The joke grows directly out
// of the scheduling blunder: "monthly" heard as "momently", the exact
// count of extra runs in a single day, and a meta punchline at the end.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARACTERS = 140;

// The one-line excuse. Kept as a single literal so the output is fully
// deterministic: no clocks, no randomness, no environment-dependent text.
const entry: string =
  "I parsed 'monthly' as 'momently' — 1,440 runs today, and now the cleanup log needs its own cleanup cron.";

// Guard the contest rules before writing anything: the entry must be a
// single non-empty line of at most 140 characters.
function validateEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be empty or whitespace only");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  const characterCount = [...text].length;
  if (characterCount > MAX_CHARACTERS) {
    throw new Error(
      `entry is ${characterCount} characters, over the ${MAX_CHARACTERS} limit`,
    );
  }
}

function resolveOutputPath(): string {
  // Grader behaviour: always /output/entry.txt. An explicit env var or
  // CLI argument only overrides the destination for local testing.
  const fromEnv = process.env.ENTRY_OUTPUT_PATH;
  if (fromEnv !== undefined && fromEnv.length > 0) {
    return fromEnv;
  }
  const fromArg = process.argv[2];
  if (fromArg !== undefined && fromArg.length > 0) {
    return fromArg;
  }
  return "/output/entry.txt";
}

function main(): void {
  validateEntry(entry);

  const outputPath = resolveOutputPath();
  const outputDir = dirname(outputPath);

  // Never create, chmod, or otherwise touch /output itself: in the
  // grader it is a mounted directory owned by another user. Only make
  // sure a local test directory exists.
  if (outputDir !== "/output") {
    mkdirSync(outputDir, { recursive: true });
  }

  writeFileSync(outputPath, `${entry}\n`, "utf8");
}

main();
