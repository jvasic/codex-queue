---
name: queue-review
description: Review a branch or file scope with independent Codex reviewers.
---

The tool root is two directories above this SKILL.md unless an installed root is specified below. Resolve docs/ and skills/ from there. Q means node "<tool root>/scripts/queue.mjs" run in the target Git repository.

Use the coordinator lock and scheduling rules in skills/queue-start/SKILL.md. Confirm the target. For branches use Q review split --target <ref> --base <base> --parts <n>. Assign each part and a unique slug to a reviewer following docs/reviewer.md, including both roots, target and repo notes. Include a usability pass when applicable. Respect available slots and delegation permissions. Consolidate verified findings by severity with file references in .codex/queue/reviews/. Queue requested fixes and recheck them.
