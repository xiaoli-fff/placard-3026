// Placard from 3026: a deadpan museum wall card for a 2026 Echo Dot.
// Idea: the placard itself is the subject (meta), and the reversal is that
// the always-listening speaker finally answers the one question its owners
// never asked — what it thought of them.
import { mkdirSync, writeFileSync } from "node:fs";

const SUBJECT = "This placard explains the 2026 Echo Dot";
const DETAIL =
  "a hockey-puck-sized speaker that spent its life listening for the word Alexa";
const REVERSAL =
  "on the day it was unplugged, answered the one question its owners never asked: what it thought of them";
const LINE = `${SUBJECT}, ${DETAIL} and, ${REVERSAL}.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
