# JSONL object filter

Keeps exactly the lines of a JSONL file that parse (with `JSON.parse`) to a
JSON object — not an array, string, number, boolean, or `null` — and writes
those lines back byte-for-byte, one per line, each terminated with LF.

Reads `/input/<id>.in` (via `MAKEFUN_INPUT_DIR`) and writes
`/output/<id>.out` (via `MAKEFUN_OUTPUT_DIR`). Lines are split on LF only, so
a CR stays part of its line; no kept lines means an empty output file.
