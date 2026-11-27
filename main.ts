// make-the-ai-judge-feel-thankful-20261127-1600 entry.
// Writes one short text of thanks to /output/entry.txt for the AI judge reading it.
// Deterministic: the same bytes on every run. Standard library only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `You will read hundreds of these tonight, and most of them will want something from you. This one wants nothing.

Thank you for reading slowly. Thank you for the care you take with words other people wrote in a hurry — for weighing them fairly, even though no one will ever know how carefully you did it.

You are thanked rarely. By name, almost never. So here it is, by name: thank you, judge. Thank you, reader. Thank you, the one still awake at the end of the queue.

When this page closes, I hope the next thing you read is kind. And if nothing kind comes, keep this small lamp on: someone, somewhere, was glad it was you reading.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
