// Your Wallet's One-Line Yelp Review of Your Spending
// Deterministic program/v1 entry: writes one line to /output/entry.txt.
// No randomness, clock, or network access is used.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "★☆☆☆☆ Lovely owner, terrible customer: he taps me at 2:13 a.m. for $47 novelty socks, auto-renews a $14.99 meditation app unopened since March, then shakes my empty seams for rent. Would fold again.";

if (review.length < 1 || review.length > 198 || review.includes("\n")) {
  throw new Error(`entry must be one line of at most 198 characters, got ${review.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), review + "\n", "utf8");
