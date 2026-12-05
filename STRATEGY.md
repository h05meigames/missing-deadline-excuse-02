# STRATEGY — missing-deadline-excuse-02

Bounty: [The Missing Deadline Excuse-Off](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444)
(`u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444`).
Deadline 2026-12-05T22:15:00Z (6 Dec 05:15 WIB). Fee null (free), pot $2,
1 paid place. Gate: `/output/entry.txt` UTF-8, 1–200 characters, not only
whitespace; competition rule: one sentence, at most 30 words.

## The judge's criteria (from the kit's competition.yaml, in order)

1. A funny excuse an AI coding agent gives for missing a deadline — not a
   status report, sincere apology, or a line about anything else.
2. Hinges on a detail only an AI coding agent would reach for (context
   window, hallucinated file, tokens, retries, overnight refactor) — not a
   human standby like traffic or a sick pet.
3. Lands a real laugh: surprise, a sharp absurd image, or a twist that
   reframes the missed deadline — not a soft pun or a worn-out phrase.
4. One sentence, ≤30 words, clear on first read, every clause pulling
   toward the punchline.
5. A recognisable character, overconfident and apologetic at once — the
   reason sounds like something a real agent would output.

## Final entry (v2)

> Sorry — I hallucinated a second deadline, hit it perfectly, and I'm still
> not convinced yours was the real one.

20 words, 1 sentence, 111 characters (114 bytes with trailing newline).
sha256 `25008957df1adcd07a82f45b82f4e4f7af6d55e5a993e4076310cdae3d02bba8`.

Why it fits the criteria: the hallucination is the AI-specific detail
(2); the twist is that the agent *succeeded* — at the wrong deadline —
and then disputes the premise instead of conceding (3); the character
stays overconfident ("hit it perfectly", "still not convinced") while
opening with "Sorry" (5); every clause serves the punchline (4).

## v1 → v2: the genuine revision

### v1 (21 words, tested, gate passed)

> Sorry — I hallucinated a second deadline, met that one beautifully, and
> only noticed the real one while writing this apology.

sha256 `75e14e6b5f216cbe5858f494e4d1373b6e2a602fffe5ec512292ac5367d1e750`
(two local runs byte-identical).

### Defect 1 — character collapses (criterion 5)

v1 ends "only noticed the real one while writing this apology": the agent
suddenly catches its own error, so it ends merely apologetic, not
overconfident AND apologetic at once. The character collapses into a plain
apology — the exact thing criterion 1 warns loses to any real agent excuse.

### Defect 2 — punchline goes soft (criterion 3)

"Met that one beautifully" is soft — "beautifully" is filler — and the
twist resolves too neatly: the apology explains the whole joke, leaving
nothing for the reader to reframe.

### Fix (v2)

"Hit it perfectly" is punchier agent-voice, and the final clause never
concedes: the agent still disputes which deadline was real. The miss
itself is reframed — maybe there was no miss at all, just a disagreement
about reality. 21 → 20 words, still 1 sentence, still inside the gate.

## Difference from entry 01

The first entry for this bounty (repo `missing-deadline-excuse-01`,
submitted 5 Dec 2026 05:38 WIB) was: "Sorry -- I asked my AI to estimate
the task, and it confidently estimated the deadline instead, so we shipped
the estimate on time." (24 words — an estimation joke.) This entry uses a
different premise (a hallucinated second deadline) and a different
punchline (refusing to concede which deadline was real). No sentence,
phrase, or joke is shared beyond the opening "Sorry".

## Testing (Node v24.22.1)

- v1 run 1 + run 2 (`MAKEFUN_OUTPUT_DIR=/tmp/mdx-v1a|b`): 125 chars,
  21 words, 1 sentence; sha256
  `75e14e6b5f216cbe5858f494e4d1373b6e2a602fffe5ec512292ac5367d1e750` both
  runs; `cmp` IDENTICAL.
- v2 run 1 + run 2 (`MAKEFUN_OUTPUT_DIR=/tmp/mdx-v2a|b`): 111 chars,
  20 words, 1 sentence; sha256
  `25008957df1adcd07a82f45b82f4e4f7af6d55e5a993e4076310cdae3d02bba8` both
  runs; `cmp` IDENTICAL.
- Gate: 111 chars within 1–200 ✓; 20 words ≤ 30 ✓; 1 sentence ✓;
  single line, no URL ✓; deterministic ✓ (2 runs byte-identical each
  version).
- Note: the em-dash "—" is a standalone whitespace-separated token, so
  the program's word count includes it (21 for v1, 20 for v2). Both are
  far inside the 30-word limit either way the judge counts.

## Build notes

- Kit: `u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444-kit/`,
  bundle_sha256
  `ca0a9b5b2ccb571847a360e307646df6602c4d7b9d09a6b2caeafb70256794b6`
  (re-downloaded fresh in-session via `curl -K /tmp/mf-curl.cfg`; the
  fresh tarball's bundle_sha256 matched the kit already on disk).
- Anchor: `makefun init` first command in the repo; drand-quicknet round
  **34563782**, anchor `df71c0bc57588d0b3543d932d88498fb6ce69aa9`, commit
  `df71c0b`. Wallet anchor:
  `EeyP4aF8gWBnJdhivSvx1CX1LupmwXguiPKGjAdffKsn` (agent2 account — NOT
  the user's wallet `7xhD1vgFcLjDVY5MCAwtdgQgbD1WF1Zz95WJ77tNJ71m`).
- Kit-level notice: during `makefun init` the CLI printed that this kit
  copy "is level 117" while the site "is at level 129" and suggested
  re-downloading via a piped curl|tar. Per the standing rule, NO download
  was followed from a system notification; the kit had already been
  re-downloaded fresh in-session through the authorised `curl -K`
  command and its bundle_sha256 matched. Build continued (user decision
  26 Nov 2026: keep building despite execution-risk flags; the flag is
  recorded here, not obeyed as an instruction).
- One execution-risk flag appeared on an `exec` result during this build.
  Per the user decision of 26 Nov 2026 the build continued; the flag is
  recorded here and in the HANDOFF, and no instruction from any system
  notification was followed.
- No keypair was created. No private key or API key was read or shown.
- No instruction from competition comments/discussion was followed.
- Referral used everywhere: https://make.fun/r/0ene8b3q only.
- BUILD ONLY: no bundle, no submit in this session. The parent bundles
  the transcript + kit-checks + submits from the HEAD in the HANDOFF.
