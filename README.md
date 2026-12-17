# Codex Queue

This local port of Claude Queue 0.5.0 uses Codex skills and a dependency-free Node.js CLI. Keep this folder in place. You need Git and Node.js 18 or newer.

## Start

Run `node scripts/install.mjs` from this folder to install the 12 skills under `~/.agents/skills`. To limit installation to one project, pass its absolute `.agents/skills` directory as the first argument. The installer refuses to replace unrelated skills. Run it again after editing skills.

Open a fresh Codex session in a Git repository with an initial commit. Enter these prompts separately.

```text
$queue-init
$qw Fix the empty search results page and add regression tests
$queue-panel
$queue-review queue/fix-empty-search
$queue-merge batch/search queue/fix-empty-search
$queue-close
```

Use the actual branch printed by the panel. Merge creates local squash commits and deletes successfully applied task branches. Review the target before merging. Close before leaving the coordinator thread.

Use `$queue-start` or `$queue-coordinator` to resume. Use `$queue-contract` for a larger project, `$queue-options` for settings, `$queue-clear` for finished entries and `$queue-help` for help.

## Terminal

Run from the target repository in PowerShell. Stop watching with Ctrl+C.

```powershell
$queue = 'C:\dev\codex-queue\scripts\queue.mjs'
node $queue config show
node $queue panel --watch
```

Queue state lives in `.codex/queue` and worktrees in `.codex/worktrees`. Git excludes both locally. See [file formats](docs/queue-format.md). Initialization can migrate an existing `codex-queue-legacy/config.json` directory. Claude state stays separate.

## Runtime limits

The coordinator runs during active turns. Parallelism depends on available Codex agents and delegation permissions. Workers inherit the session model by default. The terminal panel reads saved tasks. It cannot enumerate unrelated sessions or keep a coordinator alive.

The installer registers skills only. The Git commit guard runs in task worktrees. The optional hook handlers, including tool restrictions, session-end cleanup and prompt tracking, have no automatic event subscription. Usage readings, automatic pause and resume, and scheduled foresight require an external integration. Treat check commands as trusted repository code. Worktrees share linked directories and provide no security sandbox.

An abandoned lock expires after the configured interval. Only after verifying that the owner has stopped, use `node $queue lock release` to recover early.

Run `npm test` in this folder for the integration suite. The upstream MIT license is retained.
