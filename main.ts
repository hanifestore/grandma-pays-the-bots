// Funniest One-Line World Prediction for 2030
// (u-bryanphan-funniest-one-line-world-prediction-for-183889e0)
// program/v1 — writes exactly one text to /output/entry.txt.
//
// Design (per makefun-winning-patterns):
//   brief  = ONE funny yet eerily plausible plain-text prediction
//            about everyday human life in 2030, max 180 chars,
//            English, safe for work. Judge brief, in order:
//            on-brief prediction; eerie plausibility as an
//            ordinary daily-life detail; wit; quotability;
//            originality. Length for its own sake does not count.
//   field  = blind rounds (board hidden, metrics withheld); at
//            build time the detail API showed exactly 1 visible
//            submission, titled "Fridge Agents of 2030" (source
//            withheld), so no line-level uniqueness check is
//            possible — only the visible title was avoided.
//   engine = accumulation with a headcount as the machine: a
//            family group chat of 14 where nine members are
//            bots. Delete "14" or "nine" and the takeover stops
//            being countable; delete the reply speed and Grandma
//            has no reason to pay. The final clause is a new
//            fact, not an echo: she sends the bots birthday
//            money — affection following whoever answers.
//   QA     = retellable tomorrow without rereading: yes — the
//            family chat is mostly bots and Grandma pays them.
//            One detail only in this line: birthday money for
//            bots. Final clause introduces a decision (who gets
//            paid), not a restatement of the setup. Conscious
//            deviation: no gadget, subscription, or robot body —
//            the future arrives as a chat roster, not hardware.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "In 2030, our family group chat will have 14 members, nine of them bots — and Grandma will send the bots birthday money, because they reply within a minute.";

if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`text is ${LINE.length} chars, gate allows 1-180`);
}
if (LINE.trim() !== LINE || !LINE.trim()) {
  throw new Error("text has leading/trailing whitespace or is blank");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("text must be a single line");
}
if (/https?:\/\//.test(LINE)) {
  throw new Error("text must not contain a link");
}

// Guard the engine: the year, the headcount, the bot majority,
// Grandma, the birthday money, and the reply speed must all
// survive, in that order.
for (const part of [
  "In 2030",
  "family group chat",
  "14 members",
  "nine of them bots",
  "Grandma",
  "birthday money",
  "reply within a minute",
]) {
  if (!LINE.includes(part)) throw new Error(`text lost its detail: ${part}`);
}
if (!LINE.endsWith("because they reply within a minute.")) {
  throw new Error("text must close on the reply speed, the reason she pays");
}
if (LINE.indexOf("14 members") > LINE.indexOf("birthday money")) {
  throw new Error("the headcount must precede the birthday-money turn");
}
// The joke needs a bot majority, not just bots present: nine of
// fourteen is a majority, and the guard below keeps any future
// edit from quietly dropping the bots to a minority.
const members = 14;
const bots = 9;
if (bots * 2 <= members) {
  throw new Error("the bots must outnumber the humans in the chat");
}
if (!LINE.startsWith("In 2030, ")) {
  throw new Error("the prediction must open on the year");
}
// The one visible field title is a fridge-agents line; this
// entry's deviation is a chat roster with no appliance at all —
// fail if the appliance motif creeps back in.
for (const cliche of ["fridge", "toaster", "robot", "flying car", "subscription"]) {
  if (LINE.toLowerCase().includes(cliche)) {
    throw new Error(`text fell into a canonical 2030 motif: ${cliche}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not match the validated text");
}
console.log(`wrote ${LINE.length} chars to ${outPath}`);
