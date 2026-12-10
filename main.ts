import { chmodSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Refactored the auth module at 3 a.m. because it looked lonely, so now every login trusts everyone equally and I have never felt more alive.";

function fail(reason: string): never {
  throw new Error(`entry gate failed: ${reason}`);
}

function validateEntry(text: string): void {
  const problems: string[] = [];
  const charCount = [...text].length;
  if (charCount < 1 || charCount > 160) {
    problems.push(`length ${charCount} outside the 1-160 character gate`);
  }
  if (text.trim().length === 0) {
    problems.push("entry is only whitespace");
  }
  if (text.includes("\r") || text.includes("\n")) {
    problems.push("entry contains a newline");
  }
  if (text.trim().split(/\s+/).length < 10) {
    problems.push("entry looks too short to be a sentence");
  }
  if (problems.length > 0) {
    fail(problems.join("; "));
  }
}

validateEntry(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
if (!existsSync(outDir)) {
  mkdirSync(outDir, { recursive: true });
}
const outPath = join(outDir, "entry.txt");

const bytes = Buffer.from(ENTRY, "utf8");
writeFileSync(outPath, bytes);
chmodSync(outPath, 0o644);

// Round-trip verification on raw bytes: file must be byte-identical.
const roundTrip = readFileSync(outPath);
if (!roundTrip.equals(bytes)) {
  fail("round-trip bytes differ from ENTRY");
}

console.log(`entry written to ${outPath}: ${bytes.length} bytes, ${ENTRY.trim().split(/\s+/).length} words`);
