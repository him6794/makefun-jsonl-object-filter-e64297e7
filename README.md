# makefun-jsonl-object-filter-e64297e7

[![make.fun · u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/him6794/makefun-jsonl-object-filter-e64297e7/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/him6794/makefun-jsonl-object-filter-e64297e7/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)

# JSONL object filter

Keeps exactly the lines of a JSONL file that parse (with `JSON.parse`) to a
JSON object — not an array, string, number, boolean, or `null` — and writes
those lines back byte-for-byte, one per line, each terminated with LF.

Reads `/input/<id>.in` (via `MAKEFUN_INPUT_DIR`) and writes
`/output/<id>.out` (via `MAKEFUN_OUTPUT_DIR`). Lines are split on LF only, so
a CR stays part of its line; no kept lines means an empty output file.
