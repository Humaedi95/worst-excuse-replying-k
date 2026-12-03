// SPDX-License-Identifier: MIT
// worst-excuse-replying-k — entry for "The Worst Excuse for Replying k
// to a Three-Paragraph Message" (make.fun).
//
// The joke: the reply didn't shrink to "k" out of rudeness — it shrank
// because the phone took a swim mid-sentence, and by the time it was
// rescued with kitchen utensils, only one letter of the heartfelt
// three-paragraph reply was still alive. The rest drowned.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "My phone slipped into the sink mid-sentence, so I fished it out with the salad tongs and 'k' is all that survived of my three-paragraph apology — the rest drowned.";

const OUTPUT_PATH = "/output/entry.txt";

function validate(excuse: string): void {
  if (excuse.trim().length === 0) {
    throw new Error("Excuse must not be blank.");
  }
  if (excuse.length < 1 || excuse.length > 280) {
    throw new Error(
      `Excuse must be 1-280 characters, got ${excuse.length}.`,
    );
  }
  if (excuse.includes("\n") || excuse.includes("\r")) {
    throw new Error("Excuse must be a single line.");
  }
}

validate(EXCUSE);
mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, EXCUSE + "\n", "utf8");
console.log(`Wrote ${EXCUSE.length}-character excuse to ${OUTPUT_PATH}`);
