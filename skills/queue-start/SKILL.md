---
name: queue-start
description: Coordinate queued tasks in isolated Git worktrees with Codex workers.
---

The tool root is two directories above this SKILL.md unless an installed root is specified below. Resolve docs/ and skills/ from there. Q means node "<tool root>/scripts/queue.mjs" run in the target Git repository.

Read docs/queue-format.md and repository AGENTS.md. Run Q config show. If uninitialized suggest $queue-init. Run Q lock acquire once. On LOCKED stop unless this thread already owns the lock, verified by Q panel. Never take another coordinator's lock. Read .codex/queue/queue.md, log.md and configured master_context. Reconcile interrupted tasks against actual branches, worktrees and live agents. Preserve questions and partial work.

Maintain queue.md as the sole writer. Separate tasks with --- lines. Preserve the user's wording, attachments, dependencies and decisions. Use unique lowercase dash-separated slugs. Record branch, slug, agent and status. Refresh Q lock refresh at each update and during long waits. If ownership changes stop writing. Show Q panel on request.

For each ready task, paused first, respect max_workers, available slots, one_at_a_time and dependencies. Check Q limit status before dispatch. If paused, save progress and stop dispatching. Spawn a Codex subagent per task when delegation is authorized. Give it the absolute path to docs/worker.md, both roots, slug, title, full brief, config notes, relevant context, answers, base branch and Resume yes only for an existing task branch. Require it to follow that file and use absolute worktree paths for edits and command working directories. Inherit the current model unless explicitly directed otherwise. If delegation is unavailable, execute the same worker procedure serially. Use only accessible agents for named helpers.

Mark running, wait for results and refill free slots. Relay questions and record answers, resume existing branches with the answers. Record the worker report in log.md and update queue.md using the documented tags. Verify branch and checks before reporting completion. Keep completed branches for $queue-merge. Never publish without explicit authorization. For contracts and reviews follow the corresponding skill. Run foresight only when requested, enabled and Q foresight check returns READY, following docs/foresight.md.

Keep coordinating this thread until $queue-close. At idle summarize outcomes, blockers and remaining branches. No background timer runs between turns. Verify ownership again before resuming.
