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
// Grandma does not need a diagram; she needs a household picture
// she can hold in her head while the kettle is boiling.
// Renting is a word with weight, bills, and a landlord attached,
// which makes an abstract platform suddenly feel very concrete.
// Rain indoors is the sort of disaster she instantly understands:
// something is leaking where it absolutely should not leak.
// Apologizing, meanwhile, is the invisible labor in every service job,
// the part no dashboard measures and every customer remembers.
// Put together, she hears responsibility, not technology.
// That is the whole translation trick in a single breath.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Grandma, I'm a cloud engineer: I rent other people's computers by the hour and apologize when it rains inside them.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", { mode: 0o644 });
// Final rhythm pass done 2026-12-18; submitting this version.
