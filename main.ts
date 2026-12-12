import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// A short letter, not a market explainer: name the 2 a.m. feeling, keep one
// honest lesson (position size), and leave the friend steadier than found.
const opening =
  "Dear friend,\n\nI know that hollow feeling: refreshing the chart at 2 a.m. as if staring could undo it. It can't, and that is not a verdict on you. It is your first tuition bill in a market that charges everyone.";
const lesson =
  "Here is the one lesson worth keeping: never risk money you need to be okay. If a loss can ruin your sleep, the position was too big, whatever the coin did. Size small enough that being wrong is information, not injury.";
const closing =
  "You are not behind and not foolish; you are early in learning something hard. Eat, sleep, write down what happened, and come back smaller and calmer. Next time we check the size together before you press buy.\n\n— Your friend";
const entry = [opening, lesson, closing].join("\n\n");

// Structural check: a real letter shape — salutation, exactly one named
// lesson, an encouragement to return, and a sign-off.
if (!entry.startsWith("Dear friend,")) throw new Error("gate: no salutation");
if ((entry.match(/one lesson/g) ?? []).length !== 1) throw new Error("gate: want one lesson");
if (!/come back smaller and calmer/.test(entry)) throw new Error("gate: no encouragement");
if (!entry.endsWith("— Your friend")) throw new Error("gate: no sign-off");

// Gate: 1-700 characters.
if (entry.length < 1 || entry.length > 700) {
  throw new Error(`gate: ${entry.length} chars outside 1-700`);
}
const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", { encoding: "utf8", mode: 0o644 });
console.log(`wrote ${entry.length} chars to ${out}`);
