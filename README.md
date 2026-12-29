# Buggy Cars Rating — Playwright Test Suite

End-to-end UI and API tests for [Buggy Cars Rating](https://buggy.justtestit.org), a public
demo site built for practising test automation. The suite is written in TypeScript with
Playwright, covers the registration form field by field, exercises the public API, and
includes flows that mix the two.

This is a practice fork. The upstream repository is never modified; all work happens here.

## At a glance

| | |
|---|---|
| Application under test | <https://buggy.justtestit.org> (public demo, no local server needed) |
| Framework | Playwright 1.55 with TypeScript |
| Tests | **184 in 7 spec files** |
| Browsers configured | Chromium, Firefox, WebKit |
| Reporters | Playwright HTML report (default), Allure (optional) |
| CI | GitHub Actions and a Jenkins pipeline |

## Tech stack

- [Playwright Test](https://playwright.dev) 1.55 — runner, assertions, API request client
- TypeScript (config in `tsconfig.json`, non-strict)
- Node.js 18 or newer
- `allure-playwright` and `nyc` for the optional coverage script

## Repository layout

```
.
├── tests/
│   ├── registration/          # one spec per registration field, data-driven case tables
│   │   ├── 01-username.spec.ts
│   │   ├── 02-first_name.spec.ts
│   │   ├── 03-last_name.spec.ts
│   │   ├── 04-password.spec.ts
│   │   └── 05-confirm_password.spec.ts
│   ├── api/
│   │   ├── BuggyApi.ts               # typed client for the demo API
│   │   └── registration.api.spec.ts  # catalogue, registration, tokens, voting
│   ├── flows/
│   │   └── registration.flows.spec.ts # journeys that combine UI and API
│   ├── pages/                 # page objects
│   │   ├── RegistrationPage.ts
│   │   └── AccountPage.ts
│   ├── support/
│   │   ├── site.ts            # URLs and ids of the application under test
│   │   └── steps.ts           # runs a row of the data table against the page object
│   └── fixtures.ts            # registrationPage, api and registeredUser fixtures
├── API_testing/               # Bruno collection for exploring the API by hand
├── BUGS/                      # bug reports (bug_report.md) and screenshots
├── docs/ROADMAP.md            # planned work
├── AGENTS.md                  # rules for AI agents working in this repository
├── Jenkinsfile                # self-hosted pipeline: tests, SonarQube, Trivy, Allure
├── playwright.config.ts
└── .github/workflows/playwright.yml
```

## Getting started

Requires Node.js 18+ and npm.

```bash
npm ci
npx playwright install --with-deps chromium
```

Only Chromium is needed for the normal workflow. Install all browsers with
`npx playwright install --with-deps` if you want to run Firefox and WebKit too.

## Running the tests

| Command | What it does |
|---|---|
| `npm test` | Every test on every configured browser |
| `npx playwright test --project=chromium` | Chromium only — the run used before pushing |
| `npx playwright test tests/registration/01-username.spec.ts` | A single spec file |
| `npx playwright test -g "REG_FN_004"` | A single case by its id in the title |
| `PW_DEMO=1 npx playwright test --project=chromium` | Demo mode: headed, slow motion, video on |
| `npx playwright show-report` | Open the HTML report written to `playwright-report/` |
| `npm run test:coverage` | Allure reporter plus `nyc` coverage |

Useful configuration in `playwright.config.ts`:

- `timeout: 120_000` per test, `expect.timeout: 20_000` per assertion
- `retries: 2` and `workers: 1` on CI only
- `trace: 'on-first-retry'`
- `PW_DEMO=1` switches to headed, `slowMo: 200` and video recording

## Test suite overview

| Spec file | Tests | Coverage |
|---|---|---|
| `registration/01-username.spec.ts` | 41 | Login field: blank input, length boundaries, character classes, emoji |
| `registration/02-first_name.spec.ts` | 40 | First name field, same families of cases |
| `registration/03-last_name.spec.ts` | 40 | Last name field, same families of cases |
| `registration/04-password.spec.ts` | 39 | Password field: length, character classes, emoji |
| `registration/05-confirm_password.spec.ts` | 9 | Password confirmation plus cancel/register navigation |
| `api/registration.api.spec.ts` | 12 | Catalogue reads, registration, tokens, authenticated endpoints, voting |
| `flows/registration.flows.spec.ts` | 3 | API-created user signs in through the UI; UI registration read back over the API; duplicate username rejected |
| **Total** | **184** | |

Case ids are encoded in the test titles so a failure is easy to trace back to the test plan:

| Prefix | Field |
|---|---|
| `REG_###` | Login (username) |
| `REG_FN_###` | First name |
| `REG_LN_###` | Last name |
| `REG_P_###` | Password |
| `REG_CP_###` | Confirm password |

## How the tests are written

**Fixtures instead of a shared page.** Every test receives a fresh browser context from
`tests/fixtures.ts`, so no test can leak state into the next one and nothing needs a manual
`reload()`.

```ts
test('REG_FN_004 - Small Character less than 2', async ({ registrationPage }) => {
  // registrationPage is a fresh page, already on the registration form
});
```

**Page objects.** Locators and actions live in `tests/pages/`. `RegistrationPage` covers the
registration form (`goto`, `openFromHome`, `fill`, `click`, `register`, `validationMessages`,
`blur`, `screenshot`); `AccountPage` covers signing in and opening the profile.

**Data-driven cases.** Each spec keeps one row per scenario instead of one copy-pasted test:

```ts
const cases: RegistrationCase[] = [
  { id: 'REG_FN_005', title: 'Small Character length greater than 10 less than 20',
    steps: [{ fill: 'firstName', with: 'gjbhfihfrertt' }] },
];
```

**Web-first assertions, no fixed sleeps.** Assertions such as `expect(locator).toBeVisible()`
retry automatically. There is no `waitForTimeout` anywhere in the suite.

**Known-bug convention.** When the site does not behave as the test plan requires, the test
asserts the *correct* behaviour and is marked as an expected failure, so the suite stays green
today and turns red the moment the bug is fixed:

```ts
test.fail(true, 'BUG-007: whitespace-only login accepted');
```

All five registration fields are converted, so cases assert real behaviour instead of only
capturing a screenshot. The username, first name, last name and password cases check the
validation message (or its absence) and the Register button state. The confirm-password cases
check the mismatch message, that a partly filled form keeps its values, the button state and the
Cancel navigation. Known bugs are pinned with `test.fail(...)`, and every case still captures a
screenshot.

**Screenshots.** Each registration case captures a screenshot to
`tests/registration/screenshots/<case-id>.png`. That folder is git-ignored; `tests/screenshots/`
holds earlier committed captures from before the suite was reorganised.

## API under test

The UI talks to an AWS API Gateway backend. `tests/api/BuggyApi.ts` wraps it:

| Method and path | Auth | Purpose |
|---|---|---|
| `GET /dashboard` | — | Popular make and model |
| `GET /models?page=N` | — | Paginated model list |
| `GET /makes/{makeId}?modelsPage=1` | — | Make details with its models |
| `POST /users` | — | Register a user |
| `POST /oauth/token` | — | Obtain a bearer token (`grant_type=password`) |
| `GET /users/current` | Bearer | Signed-in user summary |
| `GET /users/profile` | Bearer | Full profile |
| `POST /models/{modelId}/vote` | Bearer | Vote for a model |

Model ids contain a pipe character, so they must be URL-encoded (`%7C`).

Two practical notes:

- Requests go through `context.request`, the browser context's own client. A standalone
  `request.newContext()` is rejected with **403** by the CloudFront front door, even though
  `curl` succeeds.
- The tests never depend on a pre-existing account: each run registers a throwaway user with a
  generated name (timestamp plus a random suffix) and fetches a token at runtime.

The `API_testing/` folder contains a [Bruno](https://www.usebruno.com) collection for exploring
the same endpoints manually.

## Bugs found

`BUGS/bug_report.md` documents the defects found while writing these tests (BUG-001 to BUG-017),
each with steps to reproduce, expected versus actual result, severity, priority and a
screenshot in `BUGS/Bug_Screenshots/`. The reports cover usability and consistency issues,
session handling, and missing validation on the registration form.

## Continuous integration

**GitHub Actions** (`.github/workflows/playwright.yml`) runs on pushes and pull requests to
`main`/`master`: installs dependencies, installs browsers, runs `npx playwright test`, and
uploads the HTML report as an artifact.

**Jenkins** (`Jenkinsfile`) is a self-hosted pipeline with these stages: clean reports, clone,
install dependencies, run Playwright inside the official
`mcr.microsoft.com/playwright:v1.55.0-jammy` image, SonarQube analysis, quality gate, Trivy
scan, then generate and deploy the Allure report. Build results are emailed with the reports
attached.

## Roadmap

Planned work is tracked in [`docs/ROADMAP.md`](docs/ROADMAP.md). The registration assertions are
done, one field per branch. Next up: linting and formatting, then reporting and CI on the fork.

## Working in this repository

[`AGENTS.md`](AGENTS.md) holds the rules for automated agents and human contributors alike.
In short:

- branch from `main`, one task per branch, keep diffs small
- push the branch and open a pull request; the maintainer merges after review
- no `waitForTimeout`; use web-first assertions and auto-waiting
- tests must be independent and must be able to fail
- verify expected results against the real behaviour of the site, not assumptions
- run `npx playwright test --project=chromium` before pushing

## How this repository is maintained

Work is taken from [`docs/ROADMAP.md`](docs/ROADMAP.md), one item per branch. An AI agent
(OpenHands) drafts the change and opens a pull request, Codex reviews it, and the maintainer
merges once the review is clean. After each merge the Chromium suite is re-run and the affected
flows are repeated by hand. Defects are recorded in `BUGS/bug_report.md`, and a case that pins a
known bug is marked with `test.fail(...)` so it turns red once the site is fixed.

The full loop, and the tools used at each step, are described in
[`docs/WORKFLOW.md`](docs/WORKFLOW.md).

## Notes and limitations

- The application is a **public demo site** shared with everyone. Tests create real accounts
  and cast real votes; keep runs small and use unique usernames.
- Tests depend on the live site being reachable. There is no mocked backend, so results can be
  affected by site outages or changes.
- The tests store no credentials: each run registers a throwaway user and requests a fresh
  token at runtime. `API_testing/collection.bru` still carries an old bearer token left over
  from manual exploration; it is expired, the tests never use it, and it should not be reused
  or copied.

## License

ISC (see `package.json`).
