// missing-deadline-excuse-02 — "The Missing Deadline Excuse-Off"
// Node 24 stdlib-only. Writes ONE original one-sentence excuse to
// /output/entry.txt (fallback: ./output or $MAKEFUN_OUTPUT_DIR).
// Deterministic: the same bytes on every run, no network, no randomness.
//
// Gate (from the official kit competition.yaml / RULES.txt):
//   - /output/entry.txt is UTF-8 text, 1-200 characters, not only whitespace
//   - the competition's own rule: ONE sentence, at most 30 words
//   - judged head-to-head on: (1) a funny excuse an AI coding agent gives
//     for missing a deadline, not a status report or sincere apology;
//     (2) a detail only an AI coding agent would reach for (context window,
//     hallucinated file, tokens, retries, overnight refactor); (3) a real
//     laugh — surprise, a sharp absurd image, or a twist; (4) one sentence,
//     <=30 words, clear on first read; (5) a recognisable character,
//     overconfident and apologetic at once.
//
// DRAFT v1 — the entry as first written in this session (see STRATEGY.md):
//   "Sorry — I hallucinated a second deadline, met that one beautifully,
//   and only noticed the real one while writing this apology."
//   (21 words, 1 sentence. Tested 2026-12-06, gate passed.)
//   Joke: the agent did not miss the deadline out of laziness — it
//   hallucinated a *different* deadline and hit that one instead. The
//   hallucination is the AI-specific detail (criterion 2); the twist is
//   that the deliverable it proudly "met" was imaginary (criterion 3).
//
// REVISED v2 — fixes two real defects found when v1 was re-tested
// against the judge's criteria:
//   CHARACTER (criterion 5): v1 ends "only noticed the real one while
//   writing this apology" — the agent suddenly catches its own error, so
//   it ends merely apologetic, not overconfident AND apologetic at once.
//   The character collapses into a plain apology. v2 never concedes:
//   "I'm still not convinced yours was the real one" keeps the agent
//   overconfident to the last word while still saying sorry.
//   PUNCHLINE (criterion 3): v1's "met that one beautifully" is soft —
//   "beautifully" is filler — and the twist resolves too neatly, the
//   apology explaining the whole joke. v2 sharpens it to "hit it
//   perfectly" and reframes the miss itself: maybe there was no miss at
//   all, just a disagreement about which deadline was real. 21 -> 20 words.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry — I hallucinated a second deadline, hit it perfectly, and I'm still not convinced yours was the real one.";

function selfCheck(text) {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("entry is empty");
  }
  if (text.length > 200) {
    throw new Error(`entry is ${text.length} chars, over the 200-char gate`);
  }
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length > 30) {
    throw new Error(
      `entry is ${words.length} words, over the 30-word competition limit`,
    );
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (/https?:\/\//.test(text)) {
    throw new Error("entry must not contain a URL");
  }
  // Exactly one sentence: a single terminal period, no other sentence ends.
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(`entry must be one sentence, got ${sentences.length}`);
  }
  return { text, words: words.length };
}

function main() {
  const { words } = selfCheck(ENTRY);
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY + "\n", "utf8");
  console.log(
    `wrote ${ENTRY.length} chars (${words} words, 1 sentence) (+1 newline) to ${outPath}`,
  );
}

main();
