---
name: queue-contract
description: Plan a large project with a reviewable specification and milestones.
---

The tool root is two directories above this SKILL.md unless an installed root is specified below. Resolve docs/ and skills/ from there. Q means node "<tool root>/scripts/queue.mjs" run in the target Git repository.

Follow skills/queue-start/SKILL.md for locking and scheduling. Have a contract writer follow docs/contract.md with both roots, project brief and relevant context. Present the contract for approval before implementation. Then enqueue dependencies in milestone order. Update contract progress, review milestones using $queue-review and record unresolved decisions.
