import { mkdirSync, writeFileSync } from "node:fs";

// One headline-style prediction for 2030: subscription fatigue, taken one
// logical step further. Short, wholesome, and just plausible enough to sting.
const line =
  "By 2030, you'll need a subscription to cancel your other subscriptions, and it auto-renews.";

if (line.length > 160) {
  throw new Error("prediction exceeds 160 characters: " + line.length);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
