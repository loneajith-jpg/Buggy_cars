# AGENTS.md

Rules for any AI agent (OpenHands, Codex, etc.) working in this repo.
This is my practice fork. The task list is in docs/ROADMAP.md.

## Git
- Work on a new branch from main. Never commit directly to main.
- Push the branch to origin and open a pull request. Do not merge it yourself; the maintainer
  merges after review.
- Never touch the upstream repo (Ajith177/Buggy_cars). Work in my fork only.
- One task per branch. Keep diffs small.
- Branch names follow docs/ROADMAP.md (for example feat/assert-username, chore/lint-format).

## Working style
- Do only the task I name from docs/ROADMAP.md.
- Do one file first and show me the result before applying the same pattern to other files.
- Explain each change in simple terms.
- Do not commit until I approve when I ask to review first.
- After a task is done and tests pass, tick it in docs/ROADMAP.md.

## Tests
- No waitForTimeout. Use web-first assertions (expect(locator)...) and auto-waiting.
- Tests must be independent. Use fixtures, no shared state between tests.
- Never weaken or delete an assertion to make a test pass.
- A test must be able to fail. Check expected results against the real behaviour of the site, not guesses.
- Run npx playwright test --project=chromium before pushing and report the result.
- The target is a public demo site. Use unique usernames, and do not run large loops against it.

## Security
- Never commit tokens, passwords or secrets. Use environment variables.
- Do not copy tokens from API_testing/collection.bru. Fetch a fresh token through the auth request.

## Code Review Rules
- Treat waitForTimeout as P1.
- Treat hard-coded tokens or credentials as P1.
- Treat tests with no assertion, or tests that can never fail, as P1.
- Flag usernames or test data that can collide when tests run in parallel.

- Known site bugs: assert the CORRECT behaviour and mark with test.fail(true, 'BUG-0xx: ...'). Never encode a bug as expected behaviour.
- Use a short timeout (2s) on assertions for known-bug rows.