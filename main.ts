// Explain Your Job to Grandma — make.fun entry.
// One line, at most 25 words, written to /output/entry.txt.
// Angle: cloud engineering translated into renting and apologizing.
// Grandma understands rent; she also understands rain indoors.
// The apology is the job description nobody puts on LinkedIn.
// Revised once for rhythm before submitting.
// Submission pass 2026-12-18: renting other people's computers is
// the honest translation of cloud that needs no jargon at all.
// Rain inside them turns an outage into a household emergency.
// Apologizing is the part grandma will nod at: that is real work.
// Twenty-one words, one breath, no acronyms left unexplained.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Grandma, I'm a cloud engineer: I rent other people's computers by the hour and apologize when it rains inside them.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", { mode: 0o644 });
// Final rhythm pass done 2026-12-18; submitting this version.
