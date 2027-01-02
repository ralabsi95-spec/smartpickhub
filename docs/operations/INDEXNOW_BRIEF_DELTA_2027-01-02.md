# IndexNow material decision-brief delta — 2 Jan 2027

Root cause: `parseDecisionBriefBlocks` accepted only historical single-quoted slug entries. New JSON-style double-quoted entries made the entire map unparseable, so the existing conservative all-guide fallback unnecessarily selected hundreds of otherwise unchanged URLs. The source contains both formats.

The narrow parser consumes the entire ordinary static literal: quoted lowercase slug keys, arrays of exact string-only model/decision/detail records, optional trailing commas, ordinary single/double-quoted literal strings. It does not execute historical source, import it, or evaluate expressions. Duplicate or unexpected keys, nonliteral assignments, computed properties, spreads, expressions, unknown escapes, extra unconsumed material and unfamiliar renderer logic all fail closed. Comments/blank lines may precede the map; the reviewed existing per-guide renderer must match the allowlisted suffix. The unchanged remainder comparison is retained; a changed remainder selects every current guide. Raw array blocks are compared conservatively: formatting within a block can over-notify one changed guide but cannot suppress a material change.

Offline exact historical native commit comparisons with the same related-map and marketplace-choice inputs, after the parser improvement:

| Material archive delta | Original explicit routes | Revised explicit routes |
| -- | --: | --: |
| 847fc3a → 99f1153 (304) | 485 | 22 |
| 99f1153 → 2056b7d (305) | 488 | 17 |
| da6eb0a → 3a4558a (307) | 492 | 20 |

These are local retrospective planner outputs, not live notifications or indexing results. New/changed products, homepage, guide index, changed related links and cross-market shopping choices remain eligible normally; draft/nonexistent/removed guide paths are not automatically submitted. Broad fallback still applies when a shared component/template or other shared source changes.

19 isolated Node tests passed, including current real mixed map, addition/change/removal/reordering, draft and nonexistent keys, malformed/adversarial literals, unknown/changed rendering remainder, escaped punctuation, trusted last-confirmed ancestor and skipped release accumulation. The production guard, expected SHA, workflow permissions, attempt and confirmation artifacts, trusted ledger lookup, conservative unknown-baseline fallback and POST behavior have not changed. No submission was performed. Release gates remain mandatory.
