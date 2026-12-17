---
name: queue-init
description: Initialize a Git repository for Codex Queue and start coordination.
---

The tool root is two directories above this SKILL.md unless an installed root is specified below. Resolve docs/ and skills/ from there. Q means node "<tool root>/scripts/queue.mjs" run in the target Git repository.

Inspect repository instructions, current branch and test commands. Run Q init, optionally with --preset node, python or mixed if suitable. Inspect Q config show. Preserve existing settings. For a new queue verify the check commands and ignored worktree links suit this repository before enabling them. Show the queue path and how to use $qw and $queue-close. Follow skills/queue-start/SKILL.md.
