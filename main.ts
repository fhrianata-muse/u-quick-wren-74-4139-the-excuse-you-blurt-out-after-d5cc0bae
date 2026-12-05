// The Excuse You Blurt Out After Wiping Production
// One line, 138 characters: a developer's excuse the instant the production
// database is gone. Writes it to /output/entry.txt, byte-identical every run.
// Chosen from 8 variants: the good-news/bad-news turn lands the replica
// texture and the double twist — "we lost nothing twice" — in one breath.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Good news: the replica is intact. Bad news: it has been replicating an empty database since Tuesday, so technically we lost nothing twice.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
