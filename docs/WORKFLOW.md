# How this repository is built and verified

This is a practice project, so the process matters as much as the tests: I write and own the
test plan, AI agents do the repetitive work, and a second agent reviews before anything lands.

## The loop

1. **Pick a task.** Everything comes from [`ROADMAP.md`](ROADMAP.md), one item per branch.
2. **Draft the change.** An AI agent (OpenHands) reads `AGENTS.md` and the roadmap, checks the
   real behaviour of the live site, makes the change on a short-lived branch, runs the suite and
   opens a pull request. It never commits to `main`.
3. **Review.** Codex reviews the pull request. Findings arrive as inline comments with a
   severity; the agent fixes them on the same branch and replies to each thread.
4. **Merge.** I merge once the review is clean.
5. **Verify.** After the merge the Chromium suite is re-run, and I repeat the affected flows by
   hand in the browser. The tests and my own eyes have to agree.
6. **Record.** Defects found along the way go into [`BUGS/bug_report.md`](../BUGS/bug_report.md).
   A test that pins a known bug is marked `test.fail(...)`, so it stays green while the bug
   exists and turns red the day it is fixed.

## Tools

| Tool | Role |
|---|---|
| OpenHands | AI agent: drafts changes, runs the suite, opens pull requests, addresses review findings |
| Codex | Reviewer: comments on pull requests before merge |
| Google Antigravity | Hands-on exploration and additional changes; same branch, pull request and review path |

## Why the manual step stays

Automated checks catch regressions in what the tests already describe. They cannot catch a
message that reads badly, a layout that moved, or a test that passes for the wrong reason. The
manual pass is what turns "the suite is green" into "the site is fine".

## Conventions this process depends on

- One task per branch, small diffs, never commit to `main`.
- No `waitForTimeout`; web-first assertions and auto-waiting only.
- Tests must be independent and must be able to fail.
- Expected results are checked against the real site, not assumed.
- Known bugs assert the correct behaviour and are marked `test.fail(...)`, never encoded as
  expected behaviour.

The binding version of these rules lives in [`AGENTS.md`](../AGENTS.md).
