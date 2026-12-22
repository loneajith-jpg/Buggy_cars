# Roadmap

Work in my fork only. One task per branch. Tick an item only after tests pass.

- [x] Fixtures instead of shared page
- [x] Data-driven tests
- [x] Page Object Model
- [x] API tests in Playwright
- [x] Mixed API and UI flows
- [x] AGENTS.md added

## Next tasks

- [ ] 1. Better assertions (one field per branch)
  - Branches: `feat/assert-username`, `feat/assert-first-name`, `feat/assert-last-name`, `feat/assert-password`, `feat/assert-confirm-password`
  - Done when: each case checks the real error message or button state, and a deliberately wrong expectation makes the test fail.

- [ ] 2. Lint and format
  - Branch: `chore/lint-format`
  - Add ESLint, Prettier, and a rule that bans `waitForTimeout`.
  - Done when: `npm run lint` passes and fails if a sleep is added.

- [ ] 3. Reporting
  - Branch: `chore/reporting`
  - Playwright HTML report (`npx playwright show-report`). Allure is optional.
  - Done when: I can open the report and explain each part.

- [ ] 4. CI on my fork
  - Branch: `chore/ci-chromium`
  - GitHub Actions runs Chromium only and passes on my fork.
  - Done when: the Actions tab on my fork shows a green run.

- [ ] 7. Keep AGENTS.md updated
  - After each task above, add the new rule to AGENTS.md.