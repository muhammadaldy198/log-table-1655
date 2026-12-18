# Fastest Log Secret Redactor

Node 22 entry (`main.ts`) for the make.fun log redactor bounty.
Masks API keys, then emails, then card numbers, in the brief's
order, leaving every other byte unchanged. Keys and cards use
the brief's regexes; emails use an '@'-anchored scanner with
char-code class tables. Input and output are handled as latin1
so non-ASCII bytes pass through exactly.

Local evidence (2026-12-18, practice log 1,821,294 bytes):
all 4 public examples byte-exact, 30,000-case fuzz against the
brief's three-replace reference with 0 mismatches, median
9.85 ms vs 14.70 ms for the previous regex-test scanner and
72.41 ms for the plain three-replace reference.
