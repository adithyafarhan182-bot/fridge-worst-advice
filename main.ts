// fridge-worst-advice — Your Fridge's Worst Advice (make.fun)
// The fridge gives its owner one line of terrible advice, in its own
// voice, honestly trying to help: it is lonely, so it asks the owner to
// leave its door open all night — the exact opposite of a fridge's job.
// The program writes that single line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Leave my door open all night \u2014 I get lonely in here, and your electricity bill was getting boring anyway.";

const out = "/output/entry.txt";
if (LINE.length < 1 || LINE.length > 280 || !LINE.trim() || LINE.includes("\n")) {
  throw new Error(`entry line must be a single line of 1-280 characters, got ${LINE.length}`);
}
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${out}`);
