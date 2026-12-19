// Grandma Job, evening rewrite after the first text was excluded.
// A duplicate line cannot rank, so the job itself changes angle.
// Office Wi-Fi gives grandma a thread she can picture breaking.
// Forty adults is a crowd she can count from the doorway.
// Laptops held like teacups turn panic into a tea party.
// Knotting the thread makes repair sound like mending socks.
// Invisible is honest: nobody in the office sees it either.
// The grown-ups are helpless in a way grandma will recognise.
// Empty cups say the work has stopped without any jargon.
// Her generation fixed things with string, patience, and knots.
// That makes the translation affectionate rather than smug.
// One breath, one broken thread, one roomful of waiting adults.
// No acronyms survive contact with grandma's kitchen table.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Grandma, I fix the office Wi-Fi: when the invisible thread breaks, forty grown-ups hold their laptops like empty teacups until I knot it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", { mode: 0o644 });
// Evening revision counted: twenty-three words in one breath.
// Teacups first, knot last, no cloud anywhere near it.
// Grandma can mend this metaphor with her own hands.
// Submitting the thread-and-teacups version tonight.
