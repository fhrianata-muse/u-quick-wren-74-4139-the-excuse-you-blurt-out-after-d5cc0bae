// The Excuse You Blurt Out After Wiping Production
// One line, 128 characters: a developer's excuse the instant the production
// database is gone. Writes it to /output/entry.txt, byte-identical every run.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters.
// Chosen from 11 variants: the rollback overshoots to before the company
// existed, and "no more tech debt" reframes the disaster as a win in one breath.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "The rollback worked perfectly — it rolled production back to before the company existed, so on the plus side, no more tech debt.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
