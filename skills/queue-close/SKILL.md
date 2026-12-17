---
name: queue-close
description: Save work and release the coordinator lock.
---

The tool root is two directories above this SKILL.md unless an installed root is specified below. Resolve docs/ and skills/ from there. Q means node "<tool root>/scripts/queue.mjs" run in the target Git repository.

Verify Q panel shows this thread owns the lock. Stop dispatching. Ask active agents to save partial work as scoped WIP commits and report completed and remaining work. Wait for reports. Log results and mark unfinished work [paused] with branch, slug and resume instructions. Preserve unanswered questions. Update [notes]. Release with Q lock release only after all workers stop.
