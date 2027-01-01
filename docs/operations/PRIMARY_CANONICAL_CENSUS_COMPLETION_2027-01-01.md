# Primary canonical 1,000-row disposition census (2027-01-01)

Scope: existing 1,000-row canonical inventory from `research/buyer-intent-1000-batch-01` (`research/BUYER_INTENT_1000_CANONICAL_INVENTORY.csv`), reconciled by exact `(source_file, source_id)` against all `primary-*.csv` files in the candidate cohort 345 tree.

- 1,000 expected, 1,000 routed/reviewed at least once, 0 remaining unmapped IDs, 0 duplicate canonical dispositions.
- Dispositions: 301 qualified, 314 mapped, 113 alias, 199 held, 26 hold, 47 candidate. The latter 272 held/hold/candidate entries are not independently accepted; revisit only with new source evidence or useful distinct buying decision; no repetitive audit.
- All primary decisions across historic source and canonical: 8,921 rows, 1,707 unique independently qualified keys. Reserve accepted: 919. Exact/new expansion accepted: 2,820. No normalized key intersections between these three populations, union 5,446 independently accepted. 16,746 raw unique candidate keys, not accepted. Target remains 20,000 qualified; 14,554 still to reach, not the raw gap. 
- Catalogue candidate: 351 guides, 2,131 product records, 1,284 US and 1,276 UK checks. Not live until merged, exact production verified and IndexNow accepted separately from indexing.
- Next: qualify independently supported, previously unreviewed reserve and source rows in parallel with new exact model opportunities/guide coverage; if reserve already has a held/mapped/alias disposition, avoid reprocessing absent material new evidence. Expand the raw pool only with useful nonduplicate high-intent regional decisions; preserve real metrics separately. Continue publication and improvement past this milestone.
