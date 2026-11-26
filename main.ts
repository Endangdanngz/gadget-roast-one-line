// Gadget Roast — one line roasting the smartwatch I wear every day.
// Writes the roast to output/entry.txt and prints it.

import { mkdirSync, writeFileSync } from "node:fs";

const roast =
  "My smartwatch tracks my sleep, steps, and heart rate around the clock: it has documented my entire decline in high definition, and its only treatment plan is confetti for standing up.";

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", roast + "\n", "utf8");
console.log(roast);
