# Fastest Log Secret Redactor

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/muhammadaldy198/log-table-1655/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/muhammadaldy198/log-table-1655/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)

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
