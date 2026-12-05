import { mkdirSync, writeFileSync } from "node:fs";

// The chosen tagline for Nightshift: the x402 economy's night auditor.
// 13 words, 95 characters, no trailing newline.
const TAGLINE =
  "Nightshift: the x402 economy's night auditor — every payment on-chain, every mistake corrected.";

const words = TAGLINE.trim().split(/\s+/).length;
if (words >= 15) {
  console.error(`Tagline has ${words} words; must be under 15.`);
  process.exit(1);
}
if (TAGLINE.length < 1 || TAGLINE.length > 100) {
  console.error(`Tagline is ${TAGLINE.length} characters; must be 1-100.`);
  process.exit(1);
}
if (TAGLINE.trim() !== TAGLINE || TAGLINE.includes("\n")) {
  console.error("Tagline must not have leading/trailing whitespace or newlines.");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TAGLINE, "utf8");
console.log(`Wrote ${TAGLINE.length} chars, ${words} words to /output/entry.txt`);
