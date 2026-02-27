## Plan: Playwright Web Automation Framework

A production-grade, TypeScript-based Playwright automation framework built on the **Page Object Model** with custom fixtures, data-driven testing, API integration, visual regression, and multi-environment/multi-role support. The target app is `https://demo.applitools.com/` with Allure + HTML reporting.

---

### Folder Structure

```
D:\AI-PlaywrightAutomation
├── playwright.config.ts          # Central Playwright config
├── tsconfig.json                 # TypeScript configuration
├── .env.dev                      # Dev environment variables
├── .env.staging                  # Staging environment variables
├── .env.prod                     # Prod environment variables
├── .gitignore
├── package.json
├── README.md
│
├── src/
│   ├── config/
│   │   └── environment.ts        # Env loader (dotenv), typed config
│   │
│   ├── fixtures/
│   │   ├── base.fixture.ts       # Core fixture (page, context overrides)
│   │   ├── auth.fixture.ts       # Auth fixture — injects authenticated pages per role
│   │   └── index.ts              # Merged fixture export (single test import)
│   │
│   ├── pages/
│   │   ├── base.page.ts          # BasePage — shared helpers (click, fill, wait, screenshot)
│   │   ├── login.page.ts         # LoginPage
│   │   └── dashboard.page.ts     # DashboardPage (example)
│   │
│   ├── api/
│   │   ├── api.client.ts         # APIRequestContext wrapper for REST calls
│   │   └── endpoints/
│   │       └── auth.api.ts       # Auth-specific API helpers (get token, create user)
│   │
│   ├── data/
│   │   ├── test-data/
│   │   │   ├── login.data.json   # Data-driven: usernames, passwords, expected results
│   │   │   └── users.data.json   # Multi-role user credentials per environment
│   │   └── data.loader.ts        # Generic JSON/CSV data loader utility
│   │
│   ├── utils/
│   │   ├── logger.ts             # Lightweight logger (console + file)
│   │   ├── waits.ts              # Custom wait helpers (retry, polling)
│   │   ├── file.utils.ts         # File I/O for downloads, uploads
│   │   └── constants.ts          # Timeouts, selectors, magic strings
│   │
│   └── types/
│       ├── env.types.ts          # Environment config interface
│       ├── test-data.types.ts    # Test data interfaces
│       └── page.types.ts         # Shared page-level types
│
├── tests/
│   ├── e2e/
│   │   ├── login.spec.ts         # Login tests (data-driven, multi-role)
│   │   └── dashboard.spec.ts     # Dashboard tests
│   │
│   └── visual/
│       ├── login.visual.spec.ts  # Visual regression for login page
│       └── snapshots/            # Baseline screenshots (auto-generated)
│
├── auth/                          # Stored auth states (generated at runtime)
│   ├── admin.state.json
│   └── user.state.json
│
└── reports/                       # Generated reports (gitignored)
    ├── html/
    └── allure-results/
```

---

### Steps

**Step 1 — Project Setup & Configuration**
- Install dependencies: `typescript`, `dotenv`, `allure-playwright`, `@types/node`
- Create `tsconfig.json` with `strict: true`, `module: "ESNext"`, `moduleResolution: "bundler"`, paths alias `@src/*` → `src/*`
- Create `playwright.config.ts` with:
  - `testDir: './tests'`
  - Projects for **Chromium**, **Firefox**, **WebKit** (desktop) + **Mobile Chrome** & **Mobile Safari**
  - A `setup` project for global auth (storage state)
  - `reporter`: `['html', { open: 'never' }]` + `['allure-playwright']`
  - `use.baseURL` loaded from env config
  - Retry: 1 on CI, 0 locally; workers: 4
  - `expect.toHaveScreenshot` tolerance settings for visual regression
- Create `.env.dev`, `.env.staging`, `.env.prod` files with `BASE_URL`, `ADMIN_USER`, `ADMIN_PASS`, `USER_USER`, `USER_PASS`
- Create `.gitignore` — ignore `node_modules/`, `auth/`, `reports/`, `test-results/`, `.env.*`

**Step 2 — Environment & Config Layer**
- Create `src/config/environment.ts` — loads the correct `.env.*` file based on `TEST_ENV` environment variable (defaults to `dev`), exports a typed `EnvironmentConfig` object
- Create `src/types/env.types.ts` — `EnvironmentConfig` interface with `baseUrl`, `users` (keyed by role), `apiBaseUrl`, `timeout`

**Step 3 — Custom Fixtures**
- Create `src/fixtures/base.fixture.ts` — extends `test` with `envConfig` fixture that provides typed environment config to all tests
- Create `src/fixtures/auth.fixture.ts` — `adminPage` and `userPage` fixtures that use `storageState` to provide pre-authenticated `Page` instances for each role; includes a global setup that:
  1. Logs in via UI (or API if available) for each role
  2. Saves storage state to `auth/admin.state.json`, `auth/user.state.json`
- Create `src/fixtures/index.ts` — merges all fixtures into a single `test` and `expect` export so tests import from one place: `import { test, expect } from '@fixtures'`

**Step 4 — Page Object Model**
- Create `src/pages/base.page.ts` — `BasePage` class with:
  - Constructor accepting `Page`
  - Common helpers: `navigate(path)`, `clickElement(locator)`, `fillField(locator, value)`, `waitForPageLoad()`, `takeScreenshot(name)`, `getByTestId(id)`
  - Built-in logging for each action
- Create `src/pages/login.page.ts` — extends `BasePage`:
  - Locators: username, password, login button, error message
  - Methods: `login(username, password)`, `getErrorMessage()`, `isLoginPageVisible()`
- Create `src/pages/dashboard.page.ts` — extends `BasePage`:
  - Locators for dashboard-specific elements
  - Methods: `isLoaded()`, `getWelcomeText()`, `getAccountBalance()`

**Step 5 — API Integration Layer**
- Create `src/api/api.client.ts` — wraps Playwright's `APIRequestContext`:
  - Methods: `get()`, `post()`, `put()`, `delete()` with typed responses, logging, and error handling
  - Auth header injection (bearer token)
- Create `src/api/endpoints/auth.api.ts` — auth-specific API calls:
  - `getAuthToken(username, password)` — for API-based login in fixtures
  - `createTestUser(role)` — pre-create test data via API

**Step 6 — Data-Driven Testing**
- Create `src/data/data.loader.ts` — generic utility to load JSON/CSV files and return typed arrays
- Create `src/data/test-data/login.data.json` — array of `{ username, password, expectedResult, description }` for parameterized login tests
- Create `src/data/test-data/users.data.json` — role-based user credentials per environment
- Create `src/types/test-data.types.ts` — interfaces for all test data shapes

**Step 7 — Utilities**
- Create `src/utils/logger.ts` — simple logger with `info`, `warn`, `error`, `debug` levels; outputs to console with timestamps; optionally writes to file
- Create `src/utils/waits.ts` — custom wait helpers: `retryAction(fn, retries, delay)`, `pollUntil(fn, timeout)`
- Create `src/utils/file.utils.ts` — helpers for file download verification, upload path resolution
- Create `src/utils/constants.ts` — default timeouts, common selectors, URL paths

**Step 8 — Test Suites**
- Create `tests/e2e/login.spec.ts`:
  - Data-driven test: iterates over `login.data.json` to test valid/invalid logins
  - Role-based test: uses `adminPage` and `userPage` fixtures to verify role-specific behavior
  - Negative tests: empty fields, locked account, SQL injection attempt
- Create `tests/e2e/dashboard.spec.ts`:
  - Uses `adminPage` fixture (pre-authenticated)
  - Verifies dashboard loads, elements visible, data correct
- Create `tests/visual/login.visual.spec.ts`:
  - Takes full-page screenshots and compares against baselines using `expect(page).toHaveScreenshot()`
  - Tests across multiple viewport sizes (desktop, tablet, mobile)

**Step 9 — Scripts & Documentation**
- Update `package.json` `scripts`:
  - `"test"`: `playwright test`
  - `"test:dev"`: `cross-env TEST_ENV=dev playwright test`
  - `"test:staging"`: `cross-env TEST_ENV=staging playwright test`
  - `"test:headed"`: `playwright test --headed`
  - `"test:ui"`: `playwright test --ui`
  - `"test:visual"`: `playwright test --grep @visual`
  - `"report:html"`: `playwright show-report`
  - `"report:allure"`: `allure serve reports/allure-results`
  - `"setup:browsers"`: `playwright install --with-deps`
- Create `README.md` — setup instructions, folder structure explanation, how to run tests, how to add new pages/tests

---

### Key Design Decisions

| Decision | Choice | Rationale |
|---|---|---|
| **Auth strategy** | Global setup + `storageState` per role | Logs in once, reuses across all tests — fastest execution |
| **POM inheritance** | `BasePage` → specific pages | Centralizes common actions, reduces duplication |
| **Fixture composition** | Merged fixture export | Single `import { test } from '@fixtures'` — clean test files |
| **Env management** | `.env.*` + `dotenv` | Simple, per-environment config; no hardcoded values in code |
| **Visual baselines** | Playwright built-in `toHaveScreenshot` | No external dependency needed; threshold configurable |
| **Data-driven** | JSON files + typed loader | Easy to maintain, version-controlled, IDE-friendly |
| **No CI/CD** | Deferred | Can be added later as a GitHub Actions / Azure pipeline |

---

### Verification

1. **Smoke check**: Run `npx playwright test tests/e2e/login.spec.ts --headed` — should open browser, login, and pass
2. **Multi-browser**: Run `npx playwright test --project=chromium --project=firefox` — both should pass
3. **Visual baseline**: Run `npx playwright test tests/visual/ --update-snapshots` to create baselines, then run again to verify they match
4. **Allure report**: Run tests, then `npx allure serve reports/allure-results` — should open a rich report
5. **Multi-env**: Run `TEST_ENV=staging npx playwright test` — should use staging credentials/URL
6. **Auth**: Verify `auth/*.state.json` files are created after the setup project runs
